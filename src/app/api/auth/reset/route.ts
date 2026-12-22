import { hashPassword, startUserSession } from "@/lib/auth";
import { sha256 } from "@/lib/admin-auth";
import { execute, isDbConfigured, query } from "@/lib/db";
import { clientIp, rateLimited } from "@/lib/places";

// Sets the new password from a reset link: once only, within the hour. Every
// other device logged in to the account is logged out.
export async function POST(req: Request) {
  if (rateLimited(`reset:${clientIp(req)}`, 10)) return Response.json({ error: "Please wait a minute and try again." }, { status: 429 });
  if (!isDbConfigured()) return Response.json({ error: "Accounts aren't available right now." }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  const token = String(body.token ?? "");
  const password = String(body.password ?? "");
  if (password.length < 8) return Response.json({ error: "Your new password needs at least 8 characters." }, { status: 400 });
  if (!/^[a-f0-9]{64}$/.test(token)) return Response.json({ error: "This link isn't valid. Ask for a new one." }, { status: 400 });
  const claimed = await execute("UPDATE password_resets SET used_at = NOW() WHERE token_hash = ? AND used_at IS NULL AND expires_at > NOW()", [sha256(token)]);
  if (claimed.affectedRows !== 1) return Response.json({ error: "This link has expired or was already used. Ask for a new one." }, { status: 400 });
  const rows = await query<{ user_id: number }>("SELECT user_id FROM password_resets WHERE token_hash = ?", [sha256(token)]);
  const userId = rows[0].user_id;
  await execute("UPDATE users SET password_hash = ? WHERE id = ?", [await hashPassword(password), userId]);
  await execute("DELETE FROM sessions WHERE user_id = ? AND is_admin = 0", [userId]);
  await execute("UPDATE password_resets SET used_at = NOW() WHERE user_id = ? AND used_at IS NULL", [userId]);
  await startUserSession(userId);
  return Response.json({ ok: true, redirect: "/account" });
}
