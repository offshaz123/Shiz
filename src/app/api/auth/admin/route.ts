import QRCode from "qrcode";
import { checkAdminLogin, failDelay, isAdminEmail, startAdminSession } from "@/lib/auth";
import { clearFailures, finishPending, isLocked, isTrustedDevice, noteFailure, signOutAllAdmins, startPending, trustThisDevice } from "@/lib/admin-auth";
import { isAdmin } from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { clientIp, rateLimited } from "@/lib/places";
import { notifyShop } from "@/lib/push";

// The admin login (page /admin-login), in two steps:
//  1. email + password. A browser trusted in the last 30 days goes straight in;
//     otherwise a half-done login is started (and, the first time, the
//     authenticator app is set up with a QR code).
//  2. the 6-digit code from the app, with "trust this browser for 30 days".
// Wrong passwords or codes lock the admin login for 15 minutes after 5 tries,
// whoever is trying and from wherever (kept in the database).
const LOCK = "admin";

export async function POST(req: Request) {
  if (rateLimited(`admin-login:${clientIp(req)}`, 10)) return Response.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
  if (!isDbConfigured()) return Response.json({ error: "The admin isn't available yet." }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  try {
    if (body.action === "logout-everywhere") {
      if (!(await isAdmin())) return Response.json({ error: "Not logged in." }, { status: 401 });
      await signOutAllAdmins();
      return Response.json({ ok: true, redirect: "/admin-login" });
    }

    const trusted = await isTrustedDevice();
    // A trusted browser can still get in while the login is locked, so a
    // stranger guessing can't lock the owner out.
    if (!trusted && (await isLocked(LOCK))) {
      await failDelay();
      return Response.json({ error: "The admin login is locked for 15 minutes after too many wrong tries." }, { status: 429 });
    }
    const failed = async (what: string) => {
      const n = await noteFailure(LOCK);
      if (n === 5)
        notifyShop({
          title: "⚠️ Admin login locked",
          body: `5 wrong admin ${what}s in a row. The admin login is locked for 15 minutes. If it wasn't you, change ADMIN_PASSWORD in Hostinger.`,
          url: "/admin",
          tag: "admin-login",
        }).catch(() => {});
      await failDelay();
    };

    if (body.step === "code") {
      const result = await finishPending(String(body.pending ?? ""), String(body.code ?? ""));
      if (result === "expired") return Response.json({ error: "That took too long. Please start again with your password.", restart: true }, { status: 400 });
      if (result === "wrong") {
        await failed("code");
        return Response.json({ error: "That code isn't right. Check the app and try the newest code." }, { status: 401 });
      }
      await clearFailures(LOCK);
      await startAdminSession();
      if (body.remember) await trustThisDevice();
      return Response.json({ ok: true, redirect: "/admin" });
    }

    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    if (!isAdminEmail(email) || !checkAdminLogin(email, password)) {
      await failed("password");
      return Response.json({ error: "That email and password don't match." }, { status: 401 });
    }
    if (trusted) {
      await clearFailures(LOCK);
      await startAdminSession();
      return Response.json({ ok: true, redirect: "/admin" });
    }
    const pending = await startPending(email);
    if (!pending.setup) return Response.json({ step: "code", pending: pending.token });
    notifyShop({ title: "🔐 Admin 2-step login being set up", body: "If this wasn't you, change ADMIN_PASSWORD in Hostinger now.", url: "/admin", tag: "admin-2fa" }).catch(() => {});
    const qr = await QRCode.toDataURL(pending.setup.url, { margin: 1, width: 240 });
    return Response.json({ step: "setup", pending: pending.token, qr, secret: pending.setup.secret });
  } catch (err) {
    console.error("Admin login failed", err);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
