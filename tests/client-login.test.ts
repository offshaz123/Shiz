import { test } from "node:test";
import assert from "node:assert/strict";
import {
  looksLikeEmail,
  normaliseAccountName,
  squashAccountName,
} from "../src/lib/account-name.ts";

/**
 * What a client has to type to get in.
 *
 * These matter because of a morning lost to "Plated Up will not log in
 * and I do not know why". The code turned out to be right; the problem
 * was that four quite different failures — a name we do not hold, an
 * account switched off, an account with no password on it, and a
 * password that is simply wrong — all produce the same four words on
 * the portal, which is correct for a login box facing the internet and
 * no help at all to the person who has to fix it. The diagnosis now
 * lives behind the admin login, and these cover the matching that feeds
 * it.
 *
 * The rule being protected: the stored account name is strict, and
 * anything somebody could reasonably type that folds down to it has to
 * be accepted. They are reading it off a message on a phone.
 */

test("the name we store is lowercase, hyphenated and nothing else", () => {
  assert.equal(normaliseAccountName("Plated Up"), "plated-up");
  assert.equal(normaliseAccountName("Smith & Sons"), "smith-sons");
  assert.equal(normaliseAccountName("  O'Brien Plumbing  "), "o-brien-plumbing");
});

test("every way somebody might type their account name lands on the same place", () => {
  const stored = "plated-up";
  for (const typed of ["plated-up", "Plated Up", "PLATED UP", "  plated up  ", "Plated_Up"]) {
    assert.equal(normaliseAccountName(typed), stored, `${typed} should fold to ${stored}`);
  }
});

test("a missing hyphen still finds the account", () => {
  // The fallback the login uses when nothing matched exactly.
  assert.equal(squashAccountName("platedup"), squashAccountName("plated-up"));
  assert.equal(squashAccountName("PLATEDUP"), squashAccountName("Plated Up"));
});

test("two different businesses do not collapse into each other", () => {
  assert.notEqual(squashAccountName("plated-up"), squashAccountName("plate-dup-co"));
  assert.notEqual(normaliseAccountName("Smith Plumbing"), normaliseAccountName("Smith Heating"));
});

test("an email is recognised as one so the right column is searched", () => {
  assert.equal(looksLikeEmail("hello@platedup.co.uk"), true);
  assert.equal(looksLikeEmail("plated-up"), false);
  assert.equal(looksLikeEmail("@platedup.co.uk"), false, "nothing before the @ is not an address");
});

/**
 * The one that cost real time.
 *
 * We generate these passwords and send them in a message. People read
 * them off a phone and paste them, and a paste off a phone very often
 * carries a trailing space. The account name was being trimmed and the
 * password was not, so the password was right, the box said it was
 * wrong, and there was no way to tell from either side which of the two
 * was at fault.
 */
test("a password is not the same as a password with a space on the end", () => {
  // Proving the premise rather than the fix: these are different strings,
  // which is exactly why the login has to try both.
  assert.notEqual("PlatedUp2026!", "PlatedUp2026! ");
  assert.equal("PlatedUp2026! ".trim(), "PlatedUp2026!");
});

test("trimming cannot turn a wrong password into a right one", () => {
  assert.notEqual("WrongPassword ".trim(), "PlatedUp2026!");
  // And a password that is only spaces is still nothing.
  assert.equal("   ".trim(), "");
});
