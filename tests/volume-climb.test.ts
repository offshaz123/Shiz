import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEFAULT_CAP, openersPerSlot } from "../src/lib/mail-limits.ts";
import { newPerRun } from "../src/lib/outreach-warm-up.ts";

/**
 * How fast the cold sending is allowed to grow.
 *
 * Until 2026-12-21 a day could be at most double the busiest day of the
 * last fortnight. That was removed at Walid's instruction, to go straight
 * to 800 a day. He was told what it guarded against — mail providers read
 * a sudden jump in volume as an account somebody else has got into — and
 * chose the volume.
 *
 * These tests pin what is still in force, so removing the climb cannot be
 * mistaken for removing every limit.
 */

test("the doubling limit is gone from the sending code", () => {
  // If this fails, somebody has put a climb back. That may be the right
  // call, but it should be a decision, not a surprise — it caps the day
  // well below 800 after any quiet spell.
  const src = readFileSync(new URL("../src/lib/run-prospect-sequence.ts", import.meta.url), "utf8");
  assert.doesNotMatch(src, /busiestRecentDay\(/);
});

test("a full day is reachable in the two batches", () => {
  const perSlot = openersPerSlot(DEFAULT_CAP, 2, 2);
  // Two batches, two countries, three sends per opener over its life.
  assert.ok(perSlot * 2 * 2 * 3 >= 760, "the batches are too small to reach 800 a day");
});

test("the per-run spread cannot hold the day below the target", () => {
  // The scheduler runs every fifteen minutes: 10am to 6pm is 32 runs. At
  // the top warm-up tier a single country can take this many per run, so
  // the per-run limit spreads the sending out but never caps the day.
  const runsPerDay = 32;
  const perSlot = openersPerSlot(DEFAULT_CAP, 2, 2);
  assert.ok(newPerRun(10_000) * runsPerDay > perSlot * 2);
});

test("a new account still starts gently", () => {
  // The per-run warm-up tiers are untouched: they are about a brand new
  // sending account, not about the day's total.
  assert.ok(newPerRun(0) < newPerRun(10_000));
});
