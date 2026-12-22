/**
 * How much mail may go out, as arithmetic and nothing else.
 *
 * Split out from send-budget.ts, which does the counting and therefore
 * talks to the database. That mattered the moment sending-hours.ts needed
 * the cap to work out a batch size, because sending-hours is imported by
 * the admin mailbox, which is a client component: importing it dragged
 * mysql2 into the browser bundle and the build failed on `Can't resolve
 * 'net'`. Typecheck and lint both passed. Only a real build caught it.
 *
 * So the rule for this file is that it imports nothing. Numbers in,
 * numbers out, safe on either side of the wire.
 */

/**
 * The mailbox's allowance, per day.
 *
 * One thousand because that is what the mailbox is actually on. The
 * Hostinger API reports the plan as `business_s_v2`, Starter Business
 * Email, with `rate_limit_outbound: "1000/86400"` — a thousand messages
 * per twenty-four hours. It was a hundred until Walid upgraded, which
 * is the ceiling that caused a hundred and three messages to be refused
 * in one day, invoices among them.
 *
 * Kept here rather than in an environment variable because changing one
 * on this host means re-sending every variable the site has, secrets
 * included, through an endpoint that reads them back masked. A number
 * in a file that deploys itself is the safer of the two. MAIL_DAILY_CAP
 * still overrides it if it is ever set.
 *
 * If the plan changes again, this is the number to change, and the only
 * one: the size of a sending batch is worked out from it.
 */
export const DEFAULT_CAP = 1000;

/**
 * Held back from cold outreach for the mail that has to go.
 *
 * An invoice, a reply to somebody who filled in the form, a reminder
 * about a booking tomorrow. These are small in number and large in
 * consequence, and they arrive when they arrive — they cannot wait for
 * tomorrow's allowance the way a cold opener can.
 */
export const RESERVE = 25;

/** Kept off the top for the handful of messages only the owner sees. */
const CLIENT_RESERVE = 10;

export type MailKind =
  /** Must not be blocked: enquiry replies, invoices, reminders, alerts. */
  | "reply"
  /** Client work in bulk: review requests sent on a client's behalf. */
  | "client"
  /** Cold: prospect openers, their chases, and the audit follow-ups. */
  | "outreach";

/**
 * The mailbox's allowance for the day.
 *
 * An environment variable because the real fix for a full mailbox is a
 * bigger plan, and when that is bought this number should change without
 * a deploy. Read on the server only: in the browser the variable is not
 * there and this falls back to the default, so nothing that a visitor
 * sees should be worked out from it.
 */
export function dailyCap(): number {
  const set = Number(process.env.MAIL_DAILY_CAP);
  return Number.isFinite(set) && set > 0 ? Math.floor(set) : DEFAULT_CAP;
}

/** The ceiling this kind of message may send the counter up to. */
/**
 * Cold outreach per day, all countries, all three steps of the sequence.
 *
 * Set by Walid on 2026-12-21: "raise to 800 a day". Explicit rather than
 * "whatever the plan allows", for two reasons. It leaves two hundred of the
 * thousand for enquiry replies, invoices and client mail, which matter more
 * than any cold email. And it means a bigger mailbox plan does not silently
 * become more cold sending — that is a decision, so it is made here or in
 * OUTREACH_PER_DAY, not by a purchase.
 *
 * Never more than the plan minus the reserve, whatever it is set to.
 */
export const DEFAULT_OUTREACH_PER_DAY = 800;

export function outreachPerDay(cap = dailyCap()): number {
  const set = Number(process.env.OUTREACH_PER_DAY);
  const target = Number.isFinite(set) && set > 0 ? Math.floor(set) : DEFAULT_OUTREACH_PER_DAY;
  return Math.max(0, Math.min(target, cap - RESERVE));
}

export function capFor(kind: MailKind, cap = dailyCap()): number {
  if (kind === "reply") return cap;
  if (kind === "client") return Math.max(0, cap - CLIENT_RESERVE);
  return outreachPerDay(cap);
}

/**
 * How many openers a day the budget can actually afford.
 *
 * An opener is not one message. It is three: itself, the day-three chase
 * and the day-five chase. Sending more openers than a third of the
 * outreach budget means the chases have nowhere to go, and a sequence
 * that opens and then goes quiet is worse than one that never opened —
 * the first email promises a follow-up and the business has been written
 * to for nothing.
 *
 * Divided again by the number of batches in a day and the number of
 * countries, because that is the shape the sending already has.
 */
export function openersPerSlot(cap: number, slots: number, regions: number): number {
  const forOutreach = outreachPerDay(cap);
  const costOfAnOpener = 3;
  const perDay = Math.floor(forOutreach / costOfAnOpener);
  return Math.max(1, Math.floor(perDay / Math.max(1, slots * regions)));
}

/**
 * Whether a failure from the mail server was "you have sent too much".
 *
 * Matched on the words rather than the code, because the code is not
 * reliable: Hostinger answers over-quota with 550 in some cases and 421 in
 * others, and 550 is also what a genuinely bad address gets. Treating a
 * bad address as a quota problem would stop the day's sending over one
 * typo, so the text has to carry the decision.
 */
export function looksLikeQuota(error: unknown): boolean {
  const text = String(
    (error as { response?: string })?.response ?? (error as Error)?.message ?? error,
  ).toLowerCase();
  return (
    text.includes("limit") ||
    text.includes("quota") ||
    text.includes("too many messages") ||
    text.includes("rate exceeded") ||
    text.includes("exceeded the maximum") ||
    text.includes("sending restricted")
  );
}

/**
 * Why one send failed, in the only three categories that change what
 * happens next.
 *
 *  - "dead"  The receiving server said the address does not exist. It will
 *            not start existing, so the address is retired straight away.
 *  - "ours"  The failure is on our side — our login, our connection, our
 *            relay. Nothing is wrong with the recipient, so it must not count
 *            against them at all.
 *  - "retry" Anything else: a temporary refusal, greylisting, a policy block.
 *            Worth another go, but not forever.
 *
 * WHY THIS EXISTS
 *
 * Before this, every failure was treated the same: write a failed row, put
 * the business back in the queue. The queue is oldest-first and the business
 * went back with its original date, so a dead address went straight back to
 * the FRONT of the queue and was tried again on the next run, and the next —
 * one failed row per run, indefinitely. Reproduced against a real database:
 * one business, six runs, six failures, front of the queue every time. That
 * is how a few hundred bad addresses become many thousands of "failed
 * emails", and it is the pattern mail servers read as a spammer: the same
 * sender hitting the same rejecting mailbox again and again.
 *
 * WHY "ours" MATTERS MORE THAN IT LOOKS
 *
 * The obvious fix is "retire an address after three failures". On its own
 * that is dangerous. If our mailbox password stops working, EVERY send fails
 * with an authentication error, and three runs later the entire prospect
 * list has been marked dead for a fault that was ours. So errors that
 * describe our own setup are recognised first and never count against the
 * business.
 *
 * "dead" leans on the enhanced status code — 5.1.x is the family for "this
 * address or domain is wrong" — plus the unambiguous phrasings. It does NOT
 * match "address rejected" on its own, because Postfix says "Recipient
 * address rejected: Access denied" for a policy block (5.7.1), which is about
 * us, not about whether the mailbox exists.
 */
export type DeliveryVerdict = "dead" | "ours" | "retry";

/**
 * Failures that are about our own sending setup. Exported as a source string
 * so the database query that discounts historical failures uses exactly the
 * same definition as the code — see listNeverContacted. Plain alternation
 * only, so it means the same thing to MariaDB's REGEXP as it does here.
 */
/**
 * The mail provider has switched off sending for the whole mailbox.
 *
 * Hostinger did this to info@ on 2026-12-16 (status "sending_spam"), and
 * every send since came back "554 5.7.1 Outbound sending is disabled for
 * this account". That is about us, not the recipient: it must never count
 * as a strike against a business, and it is a reason to stop trying
 * altogether rather than to work through the queue collecting refusals.
 * Plain alternation only, like OUR_SIDE_FAILURE, because it is part of it.
 */
export const SENDING_DISABLED =
  "outbound sending is disabled|sending is disabled for this account";

const DISABLED = new RegExp(SENDING_DISABLED, "i");

export function looksLikeSendingDisabled(error: unknown): boolean {
  return DISABLED.test(String(error ?? ""));
}

export const OUR_SIDE_FAILURE =
  SENDING_DISABLED + "|" +
  "EAUTH|authentication|invalid login|username and password|" +
  "535 |534 |530 |ECONNREFUSED|ETIMEDOUT|ENOTFOUND|ECONNRESET|EHOSTUNREACH|" +
  "ESOCKET|ETLS|greeting never received|connection timeout|certificate|" +
  "relay access denied|relaying denied|not permitted to relay|" +
  "no recipients defined";
// Deliberately NOT here:
//  - a bare "not accepted", which recipient servers also use for policy
//    blocks ("message not accepted for policy reasons"). Excusing those
//    would leave them looping forever, which is the bug this is fixing.
//  - "sender address rejected", which usually comes from the RECIPIENT'S
//    server refusing our domain. That server is not going to change its
//    mind on the fourth try either, so it should count as a strike.

const OURS = new RegExp(OUR_SIDE_FAILURE, "i");

const DEAD =
  /\b5\.1\.(0|1|2|3|6|10)\b|user unknown|unknown user|no such (user|recipient|mailbox)|user not found|recipient not found|mailbox (unavailable|not found|does not exist|is disabled)|address does not exist|does not exist|invalid recipient|unknown recipient|account (has been )?disabled|inactive user/i;

export function deliveryVerdict(error: unknown): DeliveryVerdict {
  const text = String(error ?? "");
  // Ours is checked first and wins. "530 authentication required" also
  // contains digits that could look like something else; it must never be
  // allowed to retire a recipient.
  if (OURS.test(text)) return "ours";
  if (DEAD.test(text)) return "dead";
  return "retry";
}

/**
 * How many recipient-side failures a business gets before its address is
 * retired. Three, because one is noise, two can be a bad hour on their
 * server, and by three the answer is not going to change on the fourth.
 */
export const MAX_DELIVERY_FAILURES = 3;
