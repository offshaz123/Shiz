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

/** Hostinger's Free Business Email allowance, per mailbox, per day. */
export const DEFAULT_CAP = 100;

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
export function capFor(kind: MailKind, cap = dailyCap()): number {
  if (kind === "reply") return cap;
  if (kind === "client") return Math.max(0, cap - CLIENT_RESERVE);
  return Math.max(0, cap - RESERVE);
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
  const forOutreach = Math.max(0, cap - RESERVE);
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
