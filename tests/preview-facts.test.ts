import { test } from "node:test";
import assert from "node:assert/strict";
import { rebuildFrom } from "../src/lib/site-rebuild.ts";

/**
 * What the rebuilt page is allowed to say about somebody's business.
 *
 * The one rule this generator has is that it never invents anything
 * about the prospect. Every word on a rebuilt page is theirs, read off
 * their own site, because the page carries their name at the top and a
 * confident wrong fact on it is worse than no page at all.
 *
 * These are the tests for the facts that are new — the address, the
 * opening hours — and for the one that went wrong: a real coffee
 * shop's site carried tel:+11234567890, the placeholder its theme
 * shipped with, and the rebuilt page turned it into a button telling
 * their customers to ring 123 456 7890.
 */

/** rebuildFrom returns nothing under 200 characters, so fixtures need padding. */
const FILLER = `<p>${"We have been doing this for a long time and we are good at it. ".repeat(4)}</p>`;

const page = (body: string) => `<html><head><title>A Business</title></head><body>${body}${FILLER}</body></html>`;

test("an address in their own markup is read", () => {
  const them = rebuildFrom(
    page(`<script type="application/ld+json">{"@type":"LocalBusiness",
      "address":{"streetAddress":"12 High Street","addressLocality":"Romford","postalCode":"RM1 1AA"}}</script>`),
    "https://example.com",
  );
  assert.equal(them.address, "12 High Street, Romford, RM1 1AA");
});

/**
 * The reason this only reads structured markup.
 */
test("something merely address-shaped in the page text is not an address", () => {
  const them = rebuildFrom(
    page(`<footer>Website by Someone Ltd, 44 Other Road, London EC1A 1BB</footer>`),
    "https://example.com",
  );
  assert.equal(them.address, "", "the web designer's address is not the client's");
});

test("a town on its own is not enough to call an address", () => {
  const them = rebuildFrom(
    page(`<script type="application/ld+json">{"address":{"addressLocality":"Romford"}}</script>`),
    "https://example.com",
  );
  assert.equal(them.address, "");
});

test("opening hours come out in words a person writes", () => {
  const them = rebuildFrom(
    page(`<script type="application/ld+json">{"openingHours":"Mo-Fr 09:00-17:30"}</script>`),
    "https://example.com",
  );
  assert.equal(them.hours, "Mon to Fri, 9am to 5:30pm");
});

test("a single day reads as that day", () => {
  const them = rebuildFrom(
    page(`<script type="application/ld+json">{"openingHours":"Sa 10:00-16:00"}</script>`),
    "https://example.com",
  );
  assert.equal(them.hours, "Sat, 10am to 4pm");
});

test("hours that cannot be read come back empty rather than mangled", () => {
  for (const bad of ["always", "Mo-Fr", "09:00", ""]) {
    const them = rebuildFrom(
      page(`<script type="application/ld+json">{"openingHours":"${bad}"}</script>`),
      "https://example.com",
    );
    assert.equal(them.hours, "", `"${bad}" should give nothing`);
  }
});

/**
 * The bug, as a test.
 */
test("a theme's placeholder number is not used as their phone number", () => {
  const them = rebuildFrom(page(`<a href="tel:+11234567890">Call us</a>`), "https://example.com");
  assert.equal(them.phone, "", "+1 123 456 7890 is what the theme shipped with");
});

test("the other numbers every template ships with are refused too", () => {
  for (const fake of ["tel:+441234567890", "tel:5551234567", "tel:0000000000", "tel:+12125550143"]) {
    const them = rebuildFrom(page(`<a href="${fake}">Call</a>`), "https://example.com");
    assert.equal(them.phone, "", `${fake} should be refused`);
  }
});

test("a real number is still a real number", () => {
  for (const real of ["+44 20 7946 0318", "01708 123456", "+1 212 555 7400"]) {
    const them = rebuildFrom(
      page(`<a href="tel:${real.replace(/\s/g, "")}">Call</a>`),
      "https://example.com",
    );
    assert.notEqual(them.phone, "", `${real} should be kept`);
  }
});

test("a memorable real number is not mistaken for a placeholder", () => {
  // Repeated digits are a thing real taxi firms pay for.
  const them = rebuildFrom(page(`<a href="tel:02077777000">Call</a>`), "https://example.com");
  assert.notEqual(them.phone, "");
});
