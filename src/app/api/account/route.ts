import { USER_COOKIE, getCurrentUser, hashPassword, isAdminEmail, isValidEmail, isValidPhone, verifyPassword } from "@/lib/auth";
import { cookies } from "next/headers";
import { execute, query } from "@/lib/db";
import { sendMail } from "@/lib/mail";
import { site } from "@/lib/site";

// The logged-in customer's details (used to fill in checkout).
export async function GET() {
  const user = await getCurrentUser();
  return Response.json({ user });
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const s = (k: string, max: number) => String(b[k] ?? "").trim().slice(0, max);
  const name = s("name", 200);
  const email = s("email", 190).toLowerCase();
  if (!name) return Response.json({ error: "Please enter your name." }, { status: 400 });
  if (!isValidEmail(email) || isAdminEmail(email)) return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!isValidPhone(s("phone", 40))) return Response.json({ error: "Please enter a valid UK phone number." }, { status: 400 });
  if (email !== user.email) {
    const taken = await query("SELECT id FROM users WHERE email = ? AND id <> ?", [email, user.id]);
    if (taken.length) return Response.json({ error: "Another account already uses that email." }, { status: 409 });
  }

  // A new password or a new email needs the current password (so someone
  // using a logged-in phone can't take over the account). Checked first, so
  // nothing is saved if it's wrong.
  const newPassword = String(b.newPassword ?? "");
  const emailChanged = email !== user.email;
  if (newPassword && newPassword.length < 8) return Response.json({ error: "Your new password needs at least 8 characters." }, { status: 400 });
  if (newPassword || emailChanged) {
    const rows = await query<{ password_hash: string }>("SELECT password_hash FROM users WHERE id = ?", [user.id]);
    if (!(await verifyPassword(String(b.currentPassword ?? ""), rows[0].password_hash)))
      return Response.json(
        { error: emailChanged && !newPassword ? "To change your email, type your current password in the password box below." : "Your current password isn't right." },
        { status: 400 },
      );
  }

  await execute(
    "UPDATE users SET name = ?, email = ?, phone = ?, address1 = ?, address2 = ?, town = ?, postcode = ? WHERE id = ?",
    [name, email, s("phone", 40), s("address1", 200), s("address2", 200), s("town", 100), s("postcode", 12).toUpperCase(), user.id],
  );

  if (newPassword) {
    await execute("UPDATE users SET password_hash = ? WHERE id = ?", [await hashPassword(newPassword), user.id]);
    // Other phones and computers logged in to this account are logged out.
    const token = (await cookies()).get(USER_COOKIE)?.value ?? "";
    await execute("DELETE FROM sessions WHERE user_id = ? AND is_admin = 0 AND token <> ?", [user.id, token]);
  }
  // Tell the old address, in case it wasn't them.
  if (emailChanged)
    sendMail({
      to: user.email,
      subject: `Your ${site.name} account email was changed`,
      text: `Hi ${user.name.split(" ")[0] || "there"},\n\nThe email on your ${site.name} account was just changed to ${email}. If this was you, there's nothing to do.\nIf it wasn't, reply to this email or message us on WhatsApp straight away.\n\n${site.name}`,
    }).catch((err) => console.error("Email change notice failed", err));
  return Response.json({ ok: true });
}
