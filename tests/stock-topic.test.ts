import { test } from "node:test";
import assert from "node:assert/strict";
import { guessTopic } from "../src/lib/stock-topic.ts";

/**
 * Which stock photographs a business gets, if any.
 *
 * Worth testing because the failure is visible and embarrassing in
 * exactly the place it must not be: a photograph of a restaurant
 * kitchen behind a section on a plumber's rebuilt page, on a link we
 * emailed a stranger with their own company name at the top of it.
 *
 * The important case is the last one. No match has to mean no
 * photographs rather than a default, because a generic office picture
 * behind a scaffolder's page says nothing and makes the whole thing
 * look like a template with the names swapped — which is the single
 * impression these pages exist to avoid.
 */

test("the listing's own category decides it", () => {
  assert.equal(guessTopic("barber shop", "", ""), "barber");
  assert.equal(guessTopic("Italian restaurant", "", ""), "restaurant");
  assert.equal(guessTopic("plumber", "", ""), "trades");
  assert.equal(guessTopic("car repair", "", ""), "garage");
});

test("our own industry is used when the category says nothing", () => {
  assert.equal(guessTopic("", "home-trades", ""), "trades");
  assert.equal(guessTopic("", "health-beauty", ""), "beauty");
});

test("a scaffolder is a tradesman", () => {
  // My first version of this test expected null, which was wrong about
  // the trade rather than about the code.
  assert.equal(guessTopic("scaffolding hire", "", ""), "trades");
});

test("their own words are the last resort", () => {
  assert.equal(guessTopic("", "", "Boiler servicing and emergency heating repairs"), "trades");
  assert.equal(guessTopic("", "", "Memberships, personal training and classes"), "gym");
});

/**
 * The one that matters most.
 */
test("a business we cannot place gets no stock photographs at all", () => {
  assert.equal(guessTopic("", "", ""), null);
  // A dog groomer matched the barber shelf, because grooming is a word
  // both trades use. No photograph beats a photograph of a barber shop
  // on a page about washing dogs.
  assert.equal(guessTopic("pet grooming", "", "We wash and trim dogs"), null);
  assert.equal(guessTopic("veterinary surgery", "", ""), null);
  assert.equal(guessTopic("gift wrapping service", "", "Hand wrapped presents"), null);
});

test("a listing category beats a misleading word on their site", () => {
  // A barber whose site talks about its coffee machine is a barber.
  assert.equal(
    guessTopic("barber", "", "Free coffee while you wait, best coffee in town"),
    "barber",
  );
});

test("every topic it can return has photographs collected for it", async () => {
  const { TOPICS } = await import("../src/lib/stock-photos.ts");
  for (const probe of [
    "restaurant", "barber", "nail salon", "car repair", "plumber",
    "gym", "dental clinic", "boutique", "estate agent", "accountant",
  ]) {
    const topic = guessTopic(probe, "", "");
    assert.ok(topic, `${probe} should match something`);
    assert.ok(topic in TOPICS, `${topic} must be a shelf we actually stock`);
  }
});
