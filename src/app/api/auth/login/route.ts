import { failDelay, isAdminEmail, startUserSession, verifyPassword } from "@/lib/auth";
import { clearFailures, isLocked, noteFailure } from "@/lib/admin-auth";
import { isDbConfigured, query } from "@/lib/db";
import { clientIp, rateLimited } from "@/lib/places";

export async function POST(req: Request) {
  // Slows down anyone guessing passwords (including the admin one).
  if (rateLimited(`login:${clientIp(req)}`, 10)) return Response.json({ error: "Too many attempts. Please wait a minute and try again." }, { status: 429 });
  try {
    return await handle(req);
  } catch (err) {
    console.error("Login/signup failed", err);
    // The short error code (e.g. ER_ACCESS_DENIED_ERROR) helps the shop fix settings; it reveals nothing private.
    const code = (err as { code?: string })?.code ?? "UNKNOWN";
    return Response.json(
      { error: `We couldn't connect to our database (${code}). Please try again shortly or message us on WhatsApp.` },
      { status: 500 },
    );
  }
}

async function handle(req: Request) {
  if (!isDbConfigured()) return Response.json({ error: "Accounts aren't available yet." }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  const wrong = async () => {
    await failDelay();
    return Response.json({ error: "That email and password don't match." }, { status: 401 });
  };

  // The admin logs in on its own page (/admin-login), never here.
  if (isAdminEmail(email)) return wrong();

  // 8 wrong passwords for one account locks it for 15 minutes, from any
  // connection (so changing address doesn't get round it).
  const lock = `user:${email.slice(0, 70)}`;
  if (await isLocked(lock)) {
    await failDelay();
    return Response.json({ error: "Too many wrong passwords. Please wait 15 minutes, or use \"Forgot your password?\"." }, { status: 429 });
  }
  const rows = await query<{ id: number; password_hash: string }>("SELECT id, password_hash FROM users WHERE email = ?", [email]);
  if (!rows[0] || !(await verifyPassword(password, rows[0].password_hash))) {
    await noteFailure(lock, 8);
    return wrong();
  }
  await clearFailures(lock);
  await startUserSession(rows[0].id);
  return Response.json({ ok: true, redirect: "/account" });
}
