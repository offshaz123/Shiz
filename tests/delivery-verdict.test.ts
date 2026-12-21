import { test } from "node:test";
import assert from "node:assert/strict";
import { deliveryVerdict, OUR_SIDE_FAILURE } from "../src/lib/mail-limits.ts";

/**
 * What happens to a business after one of its emails fails.
 *
 * Worth testing hard because both ways of getting it wrong are expensive.
 * Too lenient and a dead address loops forever, which is the bug that
 * produced thousands of "failed emails" out of a few hundred bad addresses.
 * Too harsh and a broken mailbox password retires the entire prospect list
 * in three runs, for a fault that was entirely ours.
 */

test("a mailbox that does not exist is retired straight away", () => {
  for (const err of [
    "Error: Can't send mail - all recipients were rejected: 550 5.1.1 <a@b.com>: Recipient address rejected: User unknown in virtual mailbox table",
    "550 5.1.1 The email account that you tried to reach does not exist.",
    "550 No such user here",
    "553 5.1.2 The recipient address <x> is not a valid RFC-5321 address",
    "550 5.1.10 RESOLVER.ADR.RecipientNotFound; Recipient not found by SMTP address lookup",
    "552 5.2.2 mailbox unavailable",
    "550 Requested action not taken: mailbox unavailable",
  ]) {
    assert.equal(deliveryVerdict(err), "dead", err);
  }
});

/**
 * The one that matters most. If any of these were treated as the
 * recipient's fault, a single bad password would wipe the list.
 */
test("a failure on our own side never counts against the business", () => {
  for (const err of [
    "Error: Invalid login: 535 5.7.8 Error: authentication failed",
    "Error: Invalid login: 535-5.7.8 Username and Password not accepted",
    "Error: connect ECONNREFUSED 127.0.0.1:465",
    "Error: Connection timeout",
    "Error: getaddrinfo ENOTFOUND smtp.hostinger.com",
    "Error: Greeting never received",
    "Error: self signed certificate in certificate chain",
    "554 5.7.1 <a@b.com>: Relay access denied",
    "Error: No recipients defined",
  ]) {
    assert.equal(deliveryVerdict(err), "ours", err);
  }
});

test("an ambiguous or temporary refusal is retried, but counted", () => {
  for (const err of [
    "451 4.7.1 Greylisting in action, please come back later",
    "421 4.7.0 Try again later, closing connection",
    // Postfix uses "address rejected" for policy blocks too. That is about
    // our reputation, not whether the mailbox exists, so it is not "dead".
    "554 5.7.1 <a@b.com>: Recipient address rejected: Access denied",
    "554 5.7.1 Message not accepted for policy reasons",
    "550 5.7.1 Our system has detected an unusual rate of unsolicited mail",
    "553 Sender address rejected: Domain not found",
    "Something nobody has seen before",
  ]) {
    assert.equal(deliveryVerdict(err), "retry", err);
  }
});

test("the SQL copy of the our-side pattern has nothing MariaDB would read differently", () => {
  // It is fed to REGEXP in listNeverContacted. Lookarounds, \\b and
  // character classes behave differently or not at all there, so the shared
  // pattern is plain alternation and nothing else.
  assert.doesNotMatch(OUR_SIDE_FAILURE, /\\|\(\?|\[|\]/);
});
