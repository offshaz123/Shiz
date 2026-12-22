import { withDb } from "./db";
import { capFor, dailyCap, openersPerSlot, type MailKind } from "./mail-limits";
import { REGIONS } from "./regions";
import { SLOTS } from "./sending-hours";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getSetting } from "./settings";

// The arithmetic lives next door in mail-limits.ts, which imports
// nothing, so that the admin page can work out a batch size without
// pulling the database driver into the browser. Re-exported here so the
// callers that want both do not need two imports.
export {
  capFor,
  dailyCap,
  DEFAULT_CAP,
  looksLikeQuota,
  openersPerSlot,
  RESERVE,
  type MailKind,
} from "./mail-limits";

/**
 * How much mail the site may send in a day, and who gets it.
 *
 * This exists because of a day that should not have happened. The mailbox
 * at Hostinger is on their Free Business Email plan, which allows one
 * hundred messages a day. The cold sequence was set to forty openers for
 * the UK and forty for America, and nobody had counted what those openers
 * cost later: each one is chased twice, on day three and day five, so
 * eighty openers a day becomes roughly two hundred and forty messages a
 * day once the sequence is full. Add the invoices, the enquiry replies and
 * the booking reminders and the mailbox hit its limit before lunch.
 *
 * What made it bad rather than merely wrong is what failure looks like
 * from the outside. Hostinger does not slow the mail down; it refuses it.
 * A hundred and three messages were rejected, and every one of them was
 * recorded against a business as an email that failed. The people who
 * needed the reply — a customer who had just filled the form in, a client
 * expecting an invoice — were in that number too, because nothing in the
 * code knew the difference between a cold opener and a reply to a paying
 * customer. They were all just sendMail calls.
 *
 * So there is one counter for the whole site, and the kind of message
 * decides how much of it that message may use. Cold outreach stops with a
 * quarter of the day's allowance still unspent; that quarter is what pays
 * for the mail that must not fail.
 *
 * The cap is an environment variable because the real fix is a bigger
 * mailbox plan, and when that is bought this number should change without
 * a deploy.
 */

/**
 * Claims one message against today's allowance.
 *
 * Two statements rather than one, and the reason is worth writing down
 * because the one-statement version looked right, passed review, and was
 * wrong in a way only a real database showed.
 *
 * It was an INSERT ... ON DUPLICATE KEY UPDATE with the increment guarded
 * by an IF, and it read the answer off affectedRows: nought meant the
 * counter had not moved, so the allowance was spent. The counter was
 * right. The answer was not. mysql2 connects with the FOUND_ROWS flag
 * set, which makes MySQL report rows it matched rather than rows it
 * changed, so a claim that changed nothing still came back as one
 * affected row. A hundred and fifteen claims against an allowance of
 * seventy-five were all granted, while the counter sat correctly at
 * seventy-five. The budget would have been enforced on paper and nowhere
 * else.
 *
 * So the increment is a plain UPDATE with the ceiling in its WHERE. When
 * the ceiling is reached the WHERE matches nothing, and no row matched is
 * nought affected rows under either flag. The row is created first by a
 * separate INSERT IGNORE, which does nothing on all but the first send of
 * the day. The UPDATE holds a row lock for its duration, so two cron runs
 * and somebody pressing send in the admin page cannot both take the last
 * one.
 *
 * A database that cannot be reached returns false. That is the cautious
 * way round: sending without being able to count is how the hundred and
 * three happened.
 */
export async function claimSend(kind: MailKind): Promise<boolean> {
  const ceiling = capFor(kind);
  if (ceiling <= 0) return false;

  const claimed = await withDb(async (db) => {
    await db.execute(`INSERT IGNORE INTO mail_budget (day, used) VALUES (CURDATE(), 0)`);
    const [result] = await db.execute<ResultSetHeader>(
      `UPDATE mail_budget SET used = used + 1 WHERE day = CURDATE() AND used < ?`,
      [ceiling],
    );
    return result.affectedRows === 1;
  });

  return claimed ?? false;
}

/**
 * Gives one back.
 *
 * Called when a send failed for a reason that did not use the allowance —
 * a refused recipient, a connection that never opened. Not called when the
 * mail server refused us for being over our limit, because in that case
 * the allowance really is gone.
 */
export async function refundSend(): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      `UPDATE mail_budget SET used = used - 1 WHERE day = CURDATE() AND used > 0`,
    );
    return true;
  });
}

export type BudgetToday = {
  used: number;
  cap: number;
  leftForOutreach: number;
  /** Held back from cold mail for invoices and enquiry replies. */
  reserve: number;
  /** How many new businesses one batch may open with, worked out from
   *  the cap. Sent to the page because the page cannot read the cap. */
  perSlot: number;
  /** Set while the mail server is refusing us for being over the limit. */
  pausedUntil: string | null;
  /** Why, in the words the pause was written with. */
  pauseReason: string | null;
  /** Non-empty while cold outreach is held, and why. */
  outreachHeld: string;
};

export async function budgetToday(): Promise<BudgetToday | null> {
  const cap = dailyCap();
  const row = await withDb(async (db) => {
    const [[used]] = await db.query<(RowDataPacket & { used: number })[]>(
      `SELECT used FROM mail_budget WHERE day = CURDATE()`,
    );
    const [[paused]] = await db.query<(RowDataPacket & { until_at: string; reason: string })[]>(
      `SELECT until_at, reason FROM mail_pauses WHERE until_at > NOW() ORDER BY until_at DESC LIMIT 1`,
    );
    return {
      used: Number(used?.used ?? 0),
      pausedUntil: paused?.until_at ?? null,
      pauseReason: paused?.reason ?? null,
    };
  });
  const outreachHeld = await getSetting("outreach_held");
  if (!row) return null;
  return {
    used: row.used,
    cap,
    leftForOutreach: Math.max(0, capFor("outreach") - row.used),
    reserve: cap - capFor("outreach"),
    perSlot: openersPerSlot(cap, SLOTS.length, REGIONS.length),
    pausedUntil: row.pausedUntil,
    pauseReason: row.pauseReason,
    outreachHeld,
  };
}

/**
 * Whether the mail server is currently refusing us for being over quota.
 *
 * Separate from the counter on purpose. The counter is what we think we
 * have sent; this is what the mail server has told us. They disagree
 * whenever something sends mail from this mailbox that this code does not
 * know about — a person using webmail, a forwarder, a message sent before
 * this counter existed — and when they disagree the mail server is right.
 */
export async function sendingPaused(): Promise<boolean> {
  const hit = await withDb(async (db) => {
    const [[row]] = await db.query<(RowDataPacket & { n: number })[]>(
      `SELECT COUNT(*) AS n FROM mail_pauses WHERE until_at > NOW()`,
    );
    return Number(row?.n ?? 0) > 0;
  });
  return hit ?? false;
}

/**
 * The mail server said no because of the daily limit. Stop trying.
 *
 * Until the end of the day in London, because that is when a daily
 * allowance resets and an hour's guess would have us walk into the same
 * wall again on the hour. Retrying a quota rejection does not deliver the
 * message; it just adds another refusal to the mailbox's record, and a
 * server that sees a client ignore its refusals treats that client worse.
 */
export async function pauseSending(why: string): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      `INSERT INTO mail_pauses (until_at, reason)
       VALUES (DATE_ADD(CURDATE(), INTERVAL 1 DAY), ?)`,
      [why.slice(0, 300)],
    );
    await db.execute(`DELETE FROM mail_pauses WHERE until_at < DATE_SUB(NOW(), INTERVAL 7 DAY)`);
    return true;
  });
}
