import { test } from "node:test";
import assert from "node:assert/strict";
import {
  capFor,
  dailyCap,
  DEFAULT_CAP,
  looksLikeQuota,
  openersPerSlot,
  RESERVE,
} from "../src/lib/send-budget.ts";

/**
 * The day's allowance of email.
 *
 * These tests exist because of a failure that was pure arithmetic and
 * invisible in every individual piece of code. The cold sequence was set
 * to forty openers a day per country. Nothing was wrong with that number
 * on its own. What was wrong was that an opener is three emails over its
 * life — itself and two chases — and nothing anywhere multiplied by three
 * and compared the answer to the hundred messages a day the mailbox
 * allows. A hundred and three emails were refused, and among them were
 * invoices and replies to people who had filled a form in that morning.
 *
 * So the arithmetic has tests now, and the thing they are really
 * protecting is the ordering: cold outreach must run out of allowance
 * while the mail that matters still has some.
 */

test("the allowance matches the plan the mailbox is actually on", () => {
  delete process.env.MAIL_DAILY_CAP;
  assert.equal(dailyCap(), DEFAULT_CAP);
  // Starter Business Email: the Hostinger API reports this mailbox as
  // rate_limit_outbound "1000/86400". If the plan changes, this changes.
  assert.equal(DEFAULT_CAP, 1000);
});

test("the environment can still override the plan's number", () => {
  process.env.MAIL_DAILY_CAP = "3000";
  assert.equal(dailyCap(), 3000);
  delete process.env.MAIL_DAILY_CAP;
});

test("nonsense in the environment variable falls back rather than sending nothing", () => {
  for (const bad of ["", "lots", "-5", "0"]) {
    process.env.MAIL_DAILY_CAP = bad;
    assert.equal(dailyCap(), DEFAULT_CAP, `${bad} should fall back`);
  }
  delete process.env.MAIL_DAILY_CAP;
});

/**
 * The whole point. Cold mail has to hit its ceiling first, with room
 * left over, or the next invoice is the one that fails.
 */
test("cold outreach runs out before anything else does", () => {
  delete process.env.MAIL_DAILY_CAP;
  assert.ok(capFor("outreach") < capFor("client"));
  assert.ok(capFor("client") < capFor("reply"));
  assert.equal(capFor("reply"), DEFAULT_CAP);
});

test("cold outreach always leaves at least the reserve", () => {
  delete process.env.MAIL_DAILY_CAP;
  delete process.env.OUTREACH_PER_DAY;
  assert.ok(DEFAULT_CAP - capFor("outreach") >= RESERVE);
  assert.ok(RESERVE >= 20, "too thin a reserve is no reserve");
});

/**
 * Walid's number, set on 2026-12-21. It used to be "the plan minus a
 * reserve of 25", which left almost nothing for enquiry replies and
 * invoices on a heavy day.
 */
test("cold outreach is 800 a day, leaving 200 for everything that matters more", () => {
  delete process.env.MAIL_DAILY_CAP;
  delete process.env.OUTREACH_PER_DAY;
  assert.equal(capFor("outreach"), 800);
  assert.equal(capFor("reply") - capFor("outreach"), 200);
});

test("the target can be changed without a code change, but never past the plan", () => {
  delete process.env.MAIL_DAILY_CAP;
  process.env.OUTREACH_PER_DAY = "500";
  assert.equal(capFor("outreach"), 500);
  // Set absurdly high, it still stops at the plan minus the reserve.
  process.env.OUTREACH_PER_DAY = "50000";
  assert.equal(capFor("outreach"), DEFAULT_CAP - RESERVE);
  // Rubbish falls back to the default rather than to zero or to infinity.
  process.env.OUTREACH_PER_DAY = "lots";
  assert.equal(capFor("outreach"), 800);
  delete process.env.OUTREACH_PER_DAY;
});

test("a tiny cap does not produce a negative allowance", () => {
  process.env.MAIL_DAILY_CAP = "5";
  assert.equal(capFor("outreach"), 0);
  assert.equal(capFor("reply"), 5);
  delete process.env.MAIL_DAILY_CAP;
});

/**
 * The arithmetic nobody did.
 */
test("a batch is sized so the chases it creates have somewhere to go", () => {
  // Two batches a day, two countries, on the hundred-a-day plan.
  const perSlot = openersPerSlot(100, 2, 2);
  const openersADay = perSlot * 2 * 2;
  // Each opener costs three sends across its life.
  assert.ok(
    openersADay * 3 <= 100 - RESERVE,
    `${openersADay} openers a day costs ${openersADay * 3} sends, over the ${100 - RESERVE} available`,
  );
});

test("the batch grows with the plan, up to the outreach target", () => {
  delete process.env.OUTREACH_PER_DAY;
  assert.ok(openersPerSlot(1000, 2, 2) > openersPerSlot(100, 2, 2));
  // Past the target a bigger plan is NOT more cold mail. Buying a bigger
  // mailbox is not a decision to send more, so it must not become one.
  assert.equal(openersPerSlot(3000, 2, 2), openersPerSlot(1000, 2, 2));
});

test("at 800 a day the sequence fits: openers plus their two chases", () => {
  delete process.env.OUTREACH_PER_DAY;
  const perSlot = openersPerSlot(1000, 2, 2);
  const openersADay = perSlot * 2 * 2;
  // Each opener costs three sends over its life. Steady state must land
  // at or under the target, or day seven's chases overrun the day.
  assert.ok(openersADay * 3 <= 800, `${openersADay} openers is ${openersADay * 3} sends`);
  // And close to it — a target that rounds down to half is not 800 a day.
  assert.ok(openersADay * 3 >= 760, `${openersADay * 3} is too far under 800`);
});

test("a batch is never zero, however small the plan", () => {
  for (const cap of [0, 1, 10, 26]) {
    assert.ok(openersPerSlot(cap, 2, 2) >= 1, `cap ${cap}`);
  }
});

/**
 * Telling "you have sent too much" apart from "no such person".
 *
 * Both come back as 550 from Hostinger, and getting it wrong in either
 * direction is costly: treat a quota refusal as a bad address and the
 * run keeps hammering a server that has already said no; treat one bad
 * address as a quota refusal and a single typo stops the day's sending.
 */
test("a quota refusal is recognised however it is worded", () => {
  assert.equal(looksLikeQuota(new Error("550 Daily sending limit exceeded")), true);
  assert.equal(looksLikeQuota({ response: "421 Too many messages, try later" }), true);
  assert.equal(looksLikeQuota(new Error("Message quota exceeded for this account")), true);
  assert.equal(looksLikeQuota({ response: "550 5.7.1 Sending restricted" }), true);
});

test("an ordinary bad address is not mistaken for a quota refusal", () => {
  assert.equal(looksLikeQuota(new Error("550 No such user here")), false);
  assert.equal(looksLikeQuota(new Error("ECONNREFUSED")), false);
  assert.equal(looksLikeQuota({ response: "553 Relay access denied" }), false);
  assert.equal(looksLikeQuota(undefined), false);
});
