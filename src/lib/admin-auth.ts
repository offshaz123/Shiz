import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { execute, query } from "./db";
import { matchTotp, newTotpSecret, otpauthUrl } from "./totp";

// The admin's 2-step login: the admin password, then a 6-digit code from an
// authenticator app. A browser can be trusted for 30 days, so the code is
// only asked for about once a month on the shop's own phone or laptop.

export const DEVICE_COOKIE = "pu_admin_device";
const DEVICE_DAYS = 30;
export const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");

// --- Lock-outs (kept in the database, so restarts don't reset them) ---

export async function isLocked(name: string) {
  const rows = await query<{ until: Date | null; fails: number }>("SELECT until, fails FROM login_locks WHERE name = ?", [name]);
  return Boolean(rows[0]?.until && new Date(rows[0].until).getTime() > Date.now());
}

// Returns how many wrong tries in a row (it locks for 15 minutes at 5).
export async function noteFailure(name: string, maxTries = 5) {
  await execute(
    `INSERT INTO login_locks (name, fails, until) VALUES (?, 1, NULL)
     ON DUPLICATE KEY UPDATE fails = IF(until IS NOT NULL AND until < NOW(), 1, fails + 1),
       until = IF(fails >= ?, NOW() + INTERVAL 15 MINUTE, IF(until IS NOT NULL AND until < NOW(), NULL, until))`,
    [name, maxTries],
  );
  const rows = await query<{ fails: number }>("SELECT fails FROM login_locks WHERE name = ?", [name]);
  return rows[0]?.fails ?? 1;
}

export async function clearFailures(name: string) {
  await execute("DELETE FROM login_locks WHERE name = ?", [name]);
}

// --- The authenticator app secret ---

type Saved = { secret: string; last: number };

async function savedSecret(): Promise<Saved | null> {
  // Set ADMIN_2FA_RESET=yes in Hostinger (then redeploy) to set the app up again,
  // e.g. after losing the phone. Remove it once done.
  if ((process.env.ADMIN_2FA_RESET ?? "").toLowerCase() === "yes") return null;
  const rows = await query<{ value: string }>("SELECT value FROM app_settings WHERE name = 'admin_totp'");
  try {
    const v = rows[0] ? (JSON.parse(rows[0].value) as Saved) : null;
    return v?.secret ? v : null;
  } catch {
    return null;
  }
}

// --- Half-done logins (password right, code still to come), 10 minutes ---

export async function startPending(email: string) {
  const token = randomBytes(32).toString("hex");
  const enrolled = await savedSecret();
  const secret = enrolled ? null : newTotpSecret();
  await execute("DELETE FROM admin_pending WHERE expires_at < NOW()");
  await execute("INSERT INTO admin_pending (token_hash, secret, expires_at) VALUES (?, ?, NOW() + INTERVAL 10 MINUTE)", [sha256(token), secret]);
  return { token, setup: secret ? { secret, url: otpauthUrl(secret, email) } : null };
}

// Checks the code for a half-done login. On success the login is used up
// (and a new app is saved, if this was the first set-up).
export async function finishPending(token: string, code: string): Promise<"ok" | "expired" | "wrong"> {
  if (!/^[a-f0-9]{64}$/.test(token)) return "expired";
  const rows = await query<{ secret: string | null }>("SELECT secret FROM admin_pending WHERE token_hash = ? AND expires_at > NOW()", [sha256(token)]);
  if (!rows[0]) return "expired";
  const enrolled = await savedSecret();
  const secret = rows[0].secret ?? enrolled?.secret;
  if (!secret) return "expired";
  const step = matchTotp(secret, code);
  // A code can only be used once.
  if (step === null || (!rows[0].secret && enrolled && step <= enrolled.last)) return "wrong";
  await execute("DELETE FROM admin_pending WHERE token_hash = ?", [sha256(token)]);
  await execute("INSERT INTO app_settings (name, value) VALUES ('admin_totp', ?) ON DUPLICATE KEY UPDATE value = VALUES(value)", [
    JSON.stringify({ secret, last: step }),
  ]);
  return "ok";
}

// --- Trusted browsers ---

export async function trustThisDevice() {
  const token = randomBytes(32).toString("hex");
  await execute("INSERT INTO admin_devices (token_hash, expires_at) VALUES (?, NOW() + INTERVAL ? DAY)", [sha256(token), DEVICE_DAYS]);
  (await cookies()).set(DEVICE_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: DEVICE_DAYS * 86_400,
  });
}

export async function isTrustedDevice() {
  const token = (await cookies()).get(DEVICE_COOKIE)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return false;
  const rows = await query("SELECT 1 FROM admin_devices WHERE token_hash = ? AND expires_at > NOW()", [sha256(token)]);
  return rows.length > 0;
}

// "Log out everywhere": every admin session and trusted browser.
export async function signOutAllAdmins() {
  await execute("DELETE FROM sessions WHERE is_admin = 1");
  await execute("DELETE FROM admin_devices");
}
