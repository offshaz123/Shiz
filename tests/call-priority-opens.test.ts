import { test } from "node:test";
import assert from "node:assert/strict";
import { planCall } from "../src/lib/call-priority.ts";
import type { Prospect } from "../src/lib/prospect-types.ts";

/**
 * Who gets rung first.
 *
 * The thing these protect is a signal that was being read backwards.
 * When a business opens the rebuilt homepage we sent them three or four
 * times, they have looked at it, probably shown somebody, and are
 * thinking about it. It is the strongest thing on the whole list and
 * the only item on it that is something they *did* rather than
 * something a scan inferred.
 *
 * It was not read at all. Worse: a business that had been emailed and
 * had not replied was scored down ten, and opening the page does not
 * count as replying — so somebody who had been back four times sank
 * below a stranger nobody had ever contacted. Walid found it from the
 * other end, looking at a call list he described as a mix.
 */

let next = 1;
const make = (over: Partial<Prospect> = {}): Prospect =>
  ({
    id: next++,
    name: "A business",
    website: "https://example.com",
    phone: "01111 000000",
    email: "a@example.com",
    emailDeadAt: null,
    address: "",
    category: "",
    town: "",
    region: "uk",
    reviews: 30,
    rating: 4.5,
    siteScore: 55,
    findings: [],
    scannedAt: "2026-11-01 10:00:00",
    status: "new",
    notes: "",
    calledAt: null,
    callbackAt: null,
    lastCall: null,
    emailedAt: null,
    preview: null,
    emailCount: 0,
    unsubscribedAt: null,
    sequenceStartedAt: null,
    ...over,
  }) as unknown as Prospect;

const withOpens = (opens: number, over: Partial<Prospect> = {}) =>
  make({
    preview: {
      url: "https://example.com/preview/x",
      sentAt: "2026-11-28 10:00:00",
      expiresAt: "2026-12-05 10:00:00",
      opens,
      lastOpenedAt: "2026-11-30 10:00:00",
    },
    ...over,
  });

test("opening the page twice puts them at the top of today", () => {
  const plan = planCall(withOpens(2));
  assert.equal(plan.urgency, "today");
  assert.ok(plan.score > 800, `score was ${plan.score}`);
});

test("more opens beat fewer", () => {
  assert.ok(planCall(withOpens(5)).score > planCall(withOpens(2)).score);
});

test("the reason says how many times, because that is what gets said on the call", () => {
  const plan = planCall(withOpens(4));
  assert.match(plan.reasons[0], /opened the website we built them 4 times/);
});

test("the opener asks what they thought, rather than selling", () => {
  const plan = planCall(withOpens(3));
  assert.match(plan.opener, /did you get a chance to look at it/i);
});

/**
 * The bug, as a test.
 */
test("three emails and four opens beats three emails and silence", () => {
  const looked = withOpens(4, { emailCount: 3 });
  const silent = make({ emailCount: 3 });
  assert.ok(
    planCall(looked).score > planCall(silent).score,
    "a business that went and looked must outrank one that ignored us",
  );
});

test("having been emailed no longer marks down somebody who looked", () => {
  // One open is a boost, not a penalty, even with emails already sent.
  const once = planCall(withOpens(1, { emailCount: 3 }));
  const never = planCall(make({ emailCount: 3 }));
  assert.ok(once.score > never.score);
});

test("a single open is worth something but is not the top of the list", () => {
  const plan = planCall(withOpens(1));
  assert.ok(plan.score < 800, "one open is not a callback");
  assert.match(plan.reasons.join(" "), /not a cold call/);
});

test("no preview at all is unchanged — nothing is invented", () => {
  const plan = planCall(make());
  assert.ok(!plan.reasons.join(" ").includes("opened"));
});

/**
 * One thing opens must never override.
 */
test("somebody who said no stays left alone however many times they looked", () => {
  const plan = planCall(withOpens(9, { status: "not-interested" }));
  assert.equal(plan.urgency, "leave-it");
});

test("an unsubscribe outranks every signal there is", () => {
  const plan = planCall(withOpens(9, { unsubscribedAt: "2026-11-29 09:00:00" }));
  assert.equal(plan.urgency, "leave-it");
});

test("a promised callback still comes before a warm browser", () => {
  const callback = planCall(make({ callbackAt: "2026-11-30 09:00:00" }), Date.parse("2026-12-01T10:00:00Z"));
  const warm = planCall(withOpens(4), Date.parse("2026-12-01T10:00:00Z"));
  assert.ok(callback.score > warm.score, "a person who asked to be rung comes first");
});
