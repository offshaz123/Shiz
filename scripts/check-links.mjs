/**
 * Every address this codebase points people at, checked.
 *
 * Written after the Mac download link on the phone setup page turned
 * out to be a 404. Zoiper had moved its download page, the link had sat
 * there broken for as long as nobody had a Mac, and the first person
 * who did was a new agent on his first week trying to get set up.
 *
 * Nothing in the build catches that: a link to another company's site
 * is a string, and strings compile.
 *
 *   node scripts/check-links.mjs
 *
 * Two things it does that a naive version gets wrong:
 *
 *  - GET, not HEAD. Zoiper answers HEAD with 404 and GET with 200, so a
 *    HEAD-based checker reports the opposite of the truth. This was the
 *    first thing that happened when the checker was written.
 *  - It follows redirects and prints where each one lands, because a
 *    link that resolves to somebody's generic homepage is as useless to
 *    the reader as a dead one, and only the final address shows it.
 *
 * Exits non-zero if any link fails.
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const ROOT = "src";
const TIMEOUT_MS = 25000;

/** Addresses that are examples, placeholders or not meant to resolve. */
const SKIP = [
  /^https?:\/\/(www\.)?example\.(com|org|net)/i,
  /^https?:\/\/localhost/i,
  /^https?:\/\/127\./,
  /shazmarketing\.com/i, // our own, covered by the site crawler
  /schema\.org/i, // structured-data vocabularies, not pages to visit
  /\$\{/, // any template literal: the real address only exists at runtime
  /\.test(\/|$)/, // reserved for tests, never resolvable
  /theirsite\.co\.uk|yourbusiness\.co\.uk/i, // placeholders shown in input boxes
  /fonts\.gstatic\.com\/?$/i, // a preconnect hint, not a page
  /^https:\/\/g\.page\/r\/?$/i, // the prefix of a Google review link, shown as a hint
];

/**
 * Endpoints a program calls, not pages a person opens.
 *
 * These answer a bare GET with 401, 403 or 405 by design — that is the
 * API refusing an unauthenticated request, which is the API working.
 * Checking them tells us nothing and reporting them as dead buries the
 * one link that really is.
 */
const APIS = [
  /googleapis\.com/i,
  /facebook\.com\/tr/i,
  /googletagmanager\.com/i,
  /connect\.facebook\.net/i,
  /mail\.hostinger\.com/i,
  /api\./i,
];

/**
 * Sites that refuse anything that looks automated.
 *
 * A 403 or 429 from these says the bot check worked, not that the page
 * is gone. Reported separately so a genuine removal is still visible.
 */
function blockedNotDead(url, status) {
  if (status !== 403 && status !== 429) return false;
  return /trustpilot|instagram|facebook|linkedin|x\.com|twitter|perplexity|tiktok/i.test(url);
}

function everyFile(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...everyFile(path));
    else if ([".ts", ".tsx", ".mjs", ".js"].includes(extname(path))) out.push(path);
  }
  return out;
}

function linksIn(path) {
  const text = readFileSync(path, "utf8");
  const found = new Map();
  for (const m of text.matchAll(/https?:\/\/[^\s"'`)<>\\]+/g)) {
    const url = m[0].replace(/[.,;:]+$/, "");
    if (SKIP.some((re) => re.test(url))) continue;
    // A line commented out is not a link anybody follows.
    const lineStart = text.lastIndexOf("\n", m.index) + 1;
    const line = text.slice(lineStart, text.indexOf("\n", m.index));
    if (/^\s*(\/\/|\*)/.test(line)) continue;
    if (!found.has(url)) found.set(url, path);
  }
  return found;
}

async function check(url) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      // GET rather than HEAD: some sites answer HEAD with 404 and GET
      // with 200, which is how this checker first reported a working
      // page as broken.
      method: "GET",
      redirect: "follow",
      signal: stop.signal,
      headers: {
        // A plain fetch with no user agent is refused by a fair number
        // of sites. Generic on purpose: nothing about this business.
        "User-Agent": "Mozilla/5.0 (compatible; link-check/1.0)",
        Accept: "text/html,*/*",
      },
    });
    return { ok: res.status < 400, status: res.status, landed: res.url };
  } catch (err) {
    return { ok: false, status: 0, landed: "", why: String(err.message || err).slice(0, 60) };
  } finally {
    clearTimeout(timer);
  }
}

const all = new Map();
for (const file of everyFile(ROOT)) {
  for (const [url, where] of linksIn(file)) if (!all.has(url)) all.set(url, where);
}

console.log(`Checking ${all.size} outside links\n`);

let broken = 0;
let skipped = 0;
for (const [url, where] of [...all].sort()) {
  if (APIS.some((re) => re.test(url))) {
    skipped += 1;
    continue;
  }
  const r = await check(url);
  if (blockedNotDead(url, r.status)) {
    console.log(`bot   ${String(r.status).padEnd(4)} ${url}  (refuses automated checks)`);
    continue;
  }
  // The anchor is dropped by the browser before the request, so a URL
  // that lands on itself minus its #fragment has not moved anywhere.
  const same = (a) => a.replace(/#.*$/, "").replace(/\/$/, "");
  const moved = r.ok && r.landed && same(r.landed) !== same(url);
  if (!r.ok) broken += 1;
  const mark = r.ok ? (moved ? "moved" : "ok   ") : "DEAD ";
  console.log(`${mark} ${String(r.status).padEnd(4)} ${url}`);
  if (!r.ok) console.log(`           in ${where}${r.why ? ` — ${r.why}` : ""}`);
  else if (moved) console.log(`           lands on ${r.landed}`);
}

console.log(`\n${all.size} links: ${broken} dead, ${skipped} API endpoints not checked.`);
process.exit(broken === 0 ? 0 : 1);
