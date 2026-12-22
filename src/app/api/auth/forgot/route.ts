import { randomBytes } from "node:crypto";
import { isValidEmail } from "@/lib/auth";
import { sha256 } from "@/lib/admin-auth";
import { execute, isDbConfigured, query } from "@/lib/db";
import { passwordResetEmail } from "@/lib/emails";
import { sendMail } from "@/lib/mail";
import { clientIp, rateLimited } from "@/lib/places";
import { requestBaseUrl } from "@/lib/stripe";

// "Forgot password": emails a one-hour, single-use link. Always answers the
// same way, so it can't be used to find out who has an account.
export async function POST(req: Request) {
  if (rateLimited(`forgot:${clientIp(req)}`, 5)) return Response.json({ error: "Please wait a minute and try again." }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  const done = Response.json({ ok: true, message: "If there's an account for that email, we've sent a link to reset the password. Check your inbox (and junk folder)." });
  if (!isValidEmail(email) || !isDbConfigured()) return done;
  try {
    const rows = await query<{ id: number; name: string }>("SELECT id, name FROM users WHERE email = ?", [email]);
    if (!rows[0]) return done;
    // At most 3 links an hour per account.
    const recent = await query<{ n: number }>("SELECT COUNT(*) AS n FROM password_resets WHERE user_id = ? AND expires_at > NOW()", [rows[0].id]);
    if (Number(recent[0]?.n ?? 0) >= 3) return done;
    const token = randomBytes(32).toString("hex");
    await execute("INSERT INTO password_resets (token_hash, user_id, expires_at) VALUES (?, ?, NOW() + INTERVAL 1 HOUR)", [sha256(token), rows[0].id]);
    const mail = passwordResetEmail(rows[0].name, `${requestBaseUrl(req)}/reset-password?t=${token}`);
    await sendMail({ to: email, subject: mail.subject, text: mail.text, html: mail.html });
  } catch (err) {
    console.error("Password reset email failed", err);
  }
  return done;
}
