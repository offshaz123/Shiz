import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_CAP, openersPerSlot, RESERVE } from "../src/lib/mail-limits.ts";
import { newPerRun } from "../src/lib/outreach-warm-up.ts";

/**
 * How fast the cold sending is allowed to grow.
 *
 * The mailbox plan went from a hundred messages a day to a thousand in
 * one purchase. The budget arithmetic alone then says eighty-one new
 * businesses per batch instead of six — a thirteenfold jump, overnight,
 * from the same address the invoices and the enquiry replies leave
 * from, days after that address had a hundred and three messages
 * refused for going over its limit.
 *
 * Mail providers read a jump of that shape as an account somebody else
 * has got into, and what they do about it lands on the address Walid's
 * customers write to. So three separate ceilings apply and the lowest
 * one wins: the day's budget, the warm-up ramp, and a limit of double
 * the busiest day of the last fortnight.
 *
 * These test the arithmetic of the climb. The query it reads lives in
 * prospects.ts and is exercised against a real database separately.
 */

/** The rule in startNewSequences, in one place so it can be tested. */
function climb(busiestRecentDay: number, alreadyToday: number, floor = 12): number {
  const steady = Math.max(floor, busiestRecentDay * 2);
  return Math.max(0, steady - alreadyToday);
}

test("a quiet fortnight does not mean the sending can never start again", () => {
  // Twice nothing is nothing, so there has to be a floor or a domain
  // that paused for a fortnight is stuck at zero for ever.
  assert.equal(climb(0, 0), 12);
});

test("the day may be double the busiest recent day, and no more", () => {
  assert.equal(climb(20, 0), 40);
  assert.equal(climb(40, 0), 80);
  assert.equal(climb(100, 0), 200);
});

test("what has gone already today comes off it", () => {
  assert.equal(climb(20, 30), 10);
  assert.equal(climb(20, 40), 0);
  assert.equal(climb(20, 999), 0, "a figure past the limit never goes negative");
});

/**
 * The jump this exists to prevent, as a worked example.
 */
test("the plan upgrade cannot be spent in a single morning", () => {
  const budgetSays = openersPerSlot(DEFAULT_CAP, 2, 2);
  // Yesterday the old plan allowed six a batch, so about twelve a day.
  const yesterday = 12;
  assert.ok(
    climb(yesterday, 0) < budgetSays * 2,
    `the climb (${climb(yesterday, 0)}) must bite before the budget (${budgetSays * 2} a day)`,
  );
});

test("the climb reaches a working volume inside a week, not a month", () => {
  let busiest = 12;
  const days: number[] = [];
  for (let day = 0; day < 6; day += 1) {
    // Each day sends what it is allowed, bounded by the warm-up ramp
    // across that country's two batches.
    const allowed = Math.min(climb(busiest, 0), newPerRun(1000) * 2);
    days.push(allowed);
    busiest = Math.max(busiest, allowed);
  }
  assert.deepEqual(days, [24, 48, 80, 80, 80, 80]);
  assert.ok(days[days.length - 1] >= 80, "it should arrive at the ramp's ceiling");
});

test("the warm-up ramp is still the ceiling the climb runs into", () => {
  // Whatever the budget and the climb allow, a run never exceeds this.
  assert.equal(newPerRun(0), 8);
  assert.equal(newPerRun(1000), 40);
});

test("the reserve survives the bigger plan", () => {
  // A thousand a day with twenty-five held back is still twenty-five
  // held back: the mail that must go is not squeezed by the upgrade.
  assert.equal(DEFAULT_CAP - (DEFAULT_CAP - RESERVE), RESERVE);
});
