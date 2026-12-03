import nodemailer from "nodemailer";
import type Mail from "nodemailer/lib/mailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import { claimSend, pauseSending, refundSend, sendingPaused } from "./send-budget";
import { looksLikeQuota, type MailKind } from "./mail-limits";

/**
 * The one place a message leaves this site.
 *
 * There used to be eleven. Every sender built its own transport out of the
 * same four environment variables and called sendMail, which was fine
 * while the only thing that could go wrong was a bad address. It stopped
 * being fine when the mailbox ran out of its daily allowance, because none
 * of the eleven could see what the other ten had sent, and the one that
 * happened to be running when the limit was reached was whichever one the
 * scheduler called next — a cold opener or an invoice, with no way for the
 * code to prefer the invoice.
 *
 * So they all come through here, they all say what kind of message they
 * are, and the budget decides. Nothing else about the message changes:
 * the options go to nodemailer exactly as they arrive, raw MIME and all,
 * so the copy filed in Sent is still the copy that was sent.
 */

export type MailOptions = Mail.Options;

export type MailResult =
  | { ok: true }
  | {
      ok: false;
      reason:
        | "no_smtp"
        /** Today's allowance for this kind of message is spent. */
        | "over_budget"
        /** The mail server itself is refusing us until the day resets. */
        | "paused"
        | "send_failed";
      error?: string;
    };

function smtp(): SMTPTransport.Options | null {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) return null;
  return {
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    // A mail server that accepts the connection and then says nothing is
    // the shape a rate limit often takes. Without these the scheduler sits
    // on it until the request times out and the run is lost.
    connectionTimeout: 15000,
    greetingTimeout: 15000,
  };
}

export function smtpConfigured(): boolean {
  return smtp() !== null;
}

/**
 * Sends one message, if today's allowance has room for this kind of one.
 *
 * The order matters. The pause is checked before the budget and the budget
 * before the connection, because both of those answers are cheap and the
 * connection is not: a run of forty refused sends against a server that
 * has already said no is forty connections, forty rejections, and forty
 * more marks against a mailbox that is already in trouble.
 */
export async function sendMail(kind: MailKind, options: MailOptions): Promise<MailResult> {
  const config = smtp();
  if (!config) return { ok: false, reason: "no_smtp" };

  // A reply to a customer still goes out while the mail server is refusing
  // cold mail. It will probably fail too, but the one message worth
  // spending a refusal on is the one somebody is waiting for.
  if (kind !== "reply" && (await sendingPaused())) {
    return { ok: false, reason: "paused" };
  }

  if (!(await claimSend(kind))) return { ok: false, reason: "over_budget" };

  try {
    await nodemailer.createTransport(config).sendMail(options);
    return { ok: true };
  } catch (err) {
    if (looksLikeQuota(err)) {
      // The allowance is genuinely gone, so this one is not refunded: the
      // counter being wrong in the direction of caution is the right way
      // for it to be wrong.
      await pauseSending(String(err).slice(0, 300));
      return { ok: false, reason: "paused", error: String(err) };
    }
    // A bad address cost us nothing, so it should not cost the day a send.
    await refundSend();
    return { ok: false, reason: "send_failed", error: String(err) };
  }
}
