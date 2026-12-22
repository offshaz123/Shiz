import { endAdminSession, endUserSession, getCurrentUser, isAdmin } from "@/lib/auth";
import { signOutAllAdmins } from "@/lib/admin-auth";
import { execute } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (body.all === true) {
    // Every session for this account, not just this browser.
    const [user, admin] = await Promise.all([getCurrentUser(), isAdmin()]);
    if (user) await execute("DELETE FROM sessions WHERE user_id = ? AND is_admin = 0", [user.id]);
    if (admin) await signOutAllAdmins();
  }
  await endUserSession();
  await endAdminSession();
  return Response.json({ ok: true });
}
