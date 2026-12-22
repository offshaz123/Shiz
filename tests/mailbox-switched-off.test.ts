import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  deliveryVerdict,
  looksLikeQuota,
  looksLikeSendingDisabled,
  OUR_SIDE_FAILURE,
  SENDING_DISABLED,
} from "../src/lib/mail-limits.ts";

/**
 * Hostinger switched sending off for info@ on 2026-12-16 and every send
 * after that came back with the line below. Until this was recognised, each
 * refusal counted as the business failing, so three runs retired good
 * businesses as "dead address" for a fault that was entirely ours.
 */
const REAL = "Error: Message failed: 554 5.7.1 Outbound sending is disabled for this account";

test("the real refusal is recognised as the mailbox being switched off", () => {
  assert.equal(looksLikeSendingDisabled(REAL), true);
  assert.equal(looksLikeSendingDisabled("550 5.1.1 User unknown"), false);
  assert.equal(looksLikeSendingDisabled("554 5.7.1 Message rejected for policy reasons"), false);
});

test("it never counts against the business", () => {
  assert.equal(deliveryVerdict(REAL), "ours");
  assert.match(REAL, new RegExp(OUR_SIDE_FAILURE, "i"));
});

test("it is not mistaken for the daily limit", () => {
  // The two need different handling: a quota resets at midnight, a
  // switched-off mailbox needs a person to ring the provider.
  assert.equal(looksLikeQuota(REAL), false);
});

test("the pattern is safe to hand to the database's REGEXP", () => {
  assert.doesNotMatch(SENDING_DISABLED, /[\\[\]]|\(\?/);
});

test("the mailer stops and holds cold email when it sees it", () => {
  const src = readFileSync(new URL("../src/lib/mailer.ts", import.meta.url), "utf8");
  assert.match(src, /looksLikeSendingDisabled\(err\)/);
  assert.match(src, /pauseSending\(/);
  assert.match(src, /setSetting\(\s*"outreach_held"/);
  // And a held outreach is checked before a send is even claimed.
  assert.ok(src.indexOf('getSetting("outreach_held")') < src.indexOf("claimSend(kind)"));
});

test("the sequence repairs the damage before it reads the queue", () => {
  const src = readFileSync(new URL("../src/lib/run-prospect-sequence.ts", import.meta.url), "utf8");
  assert.ok(src.indexOf("undoMailboxSwitchedOff()") < src.indexOf("listSequenceDue(MAX_PER_RUN)"));
});
