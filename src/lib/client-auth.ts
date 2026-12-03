import { createHmac, createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { withDb } from "./db";
import { looksLikeEmail, normaliseAccountName, squashAccountName } from "./account-name";
import type { RowDataPacket } from "mysql2";

/**
 * Login for a client looking at their own results.
 *
 * Deliberately not the admin login reused. The admin login is one shared
 * password in an environment variable, which is right when there is one
 * person and wrong the moment there are several, because a shared password
 * cannot be changed for one client without locking out the rest, and cannot
 * be revoked at all.
 *
 * So: a row per client, a password hashed with scrypt and its own salt, and
 * a cookie signed with a server secret that names which client it is. A
 * database dump does not hand anybody a working login, and switching
 * is_active off locks one client out without touching anyone else.
 *
 * The cookie carries the client id and an expiry, signed. There is no
 * session table, so an individual stolen cookie cannot be revoked — the
 * answer is to change that client's password, which changes nothing about
 * the signature, so SESSION_SECRET rotation is the blunt instrument for a
 * wider problem. Worth knowing rather than discovering.
 */

const COOKIE = "sm_client";
const SESSION_HOURS = 24 * 14;

function signingKey(): string | null {
  // Reuses the session secret the site already has rather than inventing a
  // second one nobody will remember to set.
  const value = process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD;
  return value && value.length > 0 ? value : null;
}

function sign(clientId: number, expiry: number, key: string): string {
  return createHmac("sha256", key).update(`client:${clientId}:${expiry}`).digest("hex");
}

function equals(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/** scrypt, so a stolen hash is expensive to attack rather than instant. */
export function hashPassword(password: string): { hash: string; salt: string } {
  const salt = randomBytes(16).toString("hex");
  return { hash: scryptSync(password, salt, 64).toString("hex"), salt };
}

function verifyPassword(password: string, hash: string, salt: string): boolean {
  try {
    const attempt = scryptSync(password, salt, 64);
    const stored = Buffer.from(hash, "hex");
    if (attempt.length !== stored.length) return false;
    return timingSafeEqual(attempt, stored);
  } catch {
    return false;
  }
}

interface ClientRow extends RowDataPacket {
  id: number;
  slug: string;
  name: string;
  password_hash: string | null;
  password_salt: string | null;
  is_active: number;
}

export type ClientAccount = { id: number; slug: string; name: string };

/** Null for a wrong password, an unknown client, or one switched off. */
/**
 * Signs a client in by their account name or their email address.
 *
 * Either, because the two are told to them in the same chat message and
 * nobody remembers which one the box wanted. The account name is matched
 * forgivingly — case, spaces and missing hyphens all folded away — because
 * the stored name is something we generated from their business name and
 * they are reading it off a message on a phone.
 *
 * Whatever is typed, the password still has to be right, and a failure of
 * any kind gives the same answer to the caller.
 */
export async function checkClientLogin(
  typed: string,
  password: string,
): Promise<ClientAccount | null> {
  const found = await findClient(typed);
  if (!found || !found.is_active) return null;
  if (!found.password_hash || !found.password_salt) return null;
  if (!passwordMatches(password, found.password_hash, found.password_salt)) return null;

  // Stamped here rather than in currentClient, which runs on every page
  // view: this answers "when did they last come to look", and a write on
  // each request would answer "when did they last load a page", besides
  // writing to the clients table a few times a minute while they read.
  // A failure to record it must not stop them signing in.
  await withDb(async (db) => {
    await db.execute("UPDATE clients SET last_login_at = NOW() WHERE id = ?", [found.id]);
    return true;
  });

  return { id: found.id, slug: found.slug, name: found.name };
}

/**
 * The password check, with one concession to how these are delivered.
 *
 * We generate these passwords and send them to a client in a message.
 * They read them off a phone and paste them, and a paste off a phone
 * very often carries a trailing space. The password is tried exactly as
 * typed first, so nothing about an existing password changes; only if
 * that fails is the trimmed version tried. A password that genuinely
 * ends in a space still works, and somebody whose paste picked one up
 * gets in instead of being told their password is wrong when it is not.
 */
function passwordMatches(typed: string, hash: string, salt: string): boolean {
  if (verifyPassword(typed, hash, salt)) return true;
  const trimmed = typed.trim();
  return trimmed !== typed && verifyPassword(trimmed, hash, salt);
}

/**
 * Finds the row whoever is typing meant, or null.
 *
 * Pulled out of checkClientLogin so that the admin page's "why can't
 * this client get in" check runs the same lookup rather than its own.
 * A diagnosis that does not use the real lookup is a diagnosis that
 * will one day disagree with it, and be believed.
 */
async function findClient(typed: string): Promise<ClientRow | null> {
  const name = normaliseAccountName(typed);
  const squashed = squashAccountName(typed);
  const email = typed.trim().toLowerCase();
  if (!name && !email) return null;

  const found = await withDb(async (db) => {
    // Fetched by the two things that can be unique and then matched here,
    // because "the hyphens might be missing" is not something SQL can be
    // asked. The candidate set is at most a handful of rows: an exact
    // account name, and whoever shares that email address.
    const [rows] = await db.query<ClientRow[]>(
      `SELECT id, slug, name, password_hash, password_salt, is_active
         FROM clients
        WHERE slug = ? OR (? <> '' AND LOWER(contact_email) = ?)
        LIMIT 10`,
      [name, looksLikeEmail(typed) ? email : "", email],
    );
    if (rows.length === 0) {
      // Nothing matched exactly, so try the awkward case: a stored name
      // with a hyphen in it that nobody typed. One query rather than a
      // scan, and only reached when the straightforward one found nothing.
      const [all] = await db.query<ClientRow[]>(
        `SELECT id, slug, name, password_hash, password_salt, is_active
           FROM clients WHERE is_active = 1`,
      );
      return all.find((row) => squashAccountName(row.slug) === squashed) ?? null;
    }
    // An exact account name beats an email, so that a client whose email we
    // also hold against somebody else still lands on their own account.
    return rows.find((row) => row.slug === name) ?? rows[0];
  });

  return found ?? null;
}

/**
 * Why a client cannot get in, for the admin page only.
 *
 * This exists because of a morning spent on "Plated Up will not log in
 * and I do not know why". The login tells everybody the same thing
 * whatever went wrong, which is right — telling a stranger that an
 * account name exists but the password is wrong is telling them half of
 * what they need. But it left the one person entitled to know with the
 * same four words as an attacker, and no way to find out which of four
 * quite different things had happened: the name was not the one we
 * stored, the account had been switched off, no password had ever been
 * set on it, or the password really was wrong.
 *
 * So the detail goes here, behind the admin login, where the person
 * reading it already has every one of these clients' data in front of
 * them anyway.
 */
export type LoginVerdict =
  | "ok"
  | "no-account"
  | "switched-off"
  | "no-password"
  | "wrong-password"
  | "no-database";

export async function diagnoseClientLogin(
  typed: string,
  password: string,
): Promise<{ verdict: LoginVerdict; accountName: string | null; businessName: string | null }> {
  // Told apart from "no such account" on purpose: a database that is
  // down looks exactly like a client who does not exist, and that is
  // the wrong thing to tell somebody who is trying to fix a login.
  const reachable = await withDb(async () => true);
  if (!reachable) {
    return { verdict: "no-database", accountName: null, businessName: null };
  }

  const found = await findClient(typed);
  if (!found) return { verdict: "no-account", accountName: null, businessName: null };

  const who = { accountName: found.slug, businessName: found.name };
  if (!found.is_active) return { verdict: "switched-off", ...who };
  if (!found.password_hash || !found.password_salt) {
    return { verdict: "no-password", ...who };
  }
  if (!passwordMatches(password, found.password_hash, found.password_salt)) {
    return { verdict: "wrong-password", ...who };
  }
  return { verdict: "ok", ...who };
}

export async function startClientSession(clientId: number): Promise<void> {
  const key = signingKey();
  if (!key) return;

  const expiry = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const store = await cookies();
  store.set(COOKIE, `${clientId}.${expiry}.${sign(clientId, expiry, key)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 60 * 60,
  });
}

export async function endClientSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}

/**
 * Who is looking, or null.
 *
 * Re-reads the client row on every request rather than trusting the cookie's
 * contents, so switching a client off takes effect immediately instead of
 * whenever their cookie happens to expire.
 */
export async function currentClient(): Promise<ClientAccount | null> {
  const key = signingKey();
  if (!key) return null;

  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;

  const [idPart, expiryPart, signature] = raw.split(".");
  const clientId = Number(idPart);
  const expiry = Number(expiryPart);
  if (!Number.isInteger(clientId) || clientId <= 0 || !Number.isFinite(expiry)) return null;
  if (expiry < Date.now()) return null;
  if (!signature || !equals(signature, sign(clientId, expiry, key))) return null;

  const found = await withDb(async (db) => {
    const [rows] = await db.query<ClientRow[]>(
      "SELECT id, slug, name, password_hash, password_salt, is_active FROM clients WHERE id = ? LIMIT 1",
      [clientId],
    );
    return rows[0] ?? null;
  });

  if (!found || !found.is_active) return null;
  return { id: found.id, slug: found.slug, name: found.name };
}
