/**
 * Permission testing by attack, against a running server.
 *
 * Signs in as a client and as a restricted member of staff, then types
 * the addresses each of them should not be able to reach. The question
 * it answers is the one that cannot be answered by reading code: does
 * the server actually refuse, or does it render the page and rely on
 * the navigation not linking to it.
 *
 * Why it is a script and not a unit test: the guards are in server
 * components, the sessions are signed cookies, and a test that stubbed
 * those would be testing the stubs. This drives a real browser against
 * a real build.
 *
 * It needs test rows in the database — two clients and one member of
 * staff with a single page — and it will not run against anything else.
 * It never writes, so it is safe to point at a copy of production, but
 * do not point it at the live site: it would make failed logins from
 * whatever address it runs on.
 *
 *   node scripts/check-permissions.mjs [base-url]
 *
 * Exits non-zero if any page is served to a role that should not have
 * it, or if one role's data appears while another is signed in.
 */

import { chromium } from "/opt/node-tools/node_modules/playwright/index.mjs";

const BASE = process.argv[2] || "http://127.0.0.1:3101";
const PASS = process.env.TEST_PASSWORD || "TestPassword123!";

/** What the server says when a signed-in person opens a page they lack. */
const REFUSED = /is not on your account/i;

/** Pages each role is legitimately allowed to open. Everything else
 *  tried below must come back refused. */
const CLIENT_MAY_SEE = new Set([
  "/portal",
  "/portal/customers",
  "/portal/invoices",
  "/portal/quotes",
  "/portal/calendar",
  "/portal/business",
  "/portal/marketing",
  "/portal/opportunities",
]);

const STAFF_MAY_SEE = new Set(["/admin/prospects", "/admin/guide", "/admin/calendar", "/admin/phone"]);

async function bodyText(page) {
  return ((await page.textContent("body").catch(() => "")) || "").replace(/\s+/g, " ");
}

async function probe(page, path, forbidden) {
  const res = await page.goto(BASE + path, { waitUntil: "networkidle" }).catch(() => null);
  const status = res ? res.status() : 0;
  const body = await bodyText(page);
  const askedToSignIn = Boolean(await page.$('input[type="password"]'));
  const refused = REFUSED.test(body) || askedToSignIn || status === 401 || status === 403;
  return {
    path,
    status,
    refused,
    served: status === 200 && !refused,
    leaked: forbidden.filter((needle) => body.includes(needle)),
  };
}

/**
 * Signing in, and proving it worked.
 *
 * The proof matters. An earlier version of this read the page straight
 * after clicking, which races the redirect, so every sign-in looked
 * like a failure and the whole run reported that a logged-out browser
 * could not see anything — true, and worth nothing.
 */
async function signIn(page, fill) {
  await page.waitForTimeout(400);
  await fill(page);
  await Promise.all([page.waitForLoadState("networkidle"), page.click('button[type="submit"]')]);
  await page.waitForTimeout(600);
  const stillAsking = Boolean(await page.$('input[type="password"]'));
  if (stillAsking) {
    throw new Error(
      `could not sign in at ${page.url()} — check the test rows exist and that the ` +
        `login rate limit is not holding (DELETE FROM login_attempts)`,
    );
  }
}

async function main() {
  const browser = await chromium.launch({ args: ["--no-sandbox"] });
  const rows = [];

  // ---- a client, trying to reach the other client and the admin ----
  const clientCtx = await browser.newContext();
  const client = await clientCtx.newPage();
  await client.goto(`${BASE}/portal`, { waitUntil: "networkidle" });
  await signIn(client, async (p) => {
    await p.fill('input[name="slug"]', "test-alpha");
    await p.fill('input[name="password"]', PASS);
  });

  const othersData = ["SECRET-LEAD-TEST-BETA", "SECRET-CUSTOMER-TEST-BETA", "Test Beta Ltd"];
  for (const path of [
    ...CLIENT_MAY_SEE,
    "/portal/customers/1",
    "/portal/invoices/1",
    "/admin",
    "/admin/clients",
    "/admin/clients/test-beta",
    "/admin/prospects",
    "/admin/emails",
    "/admin/staff",
    "/admin/settings",
    "/admin/leads",
    "/admin/money",
  ]) {
    rows.push({ who: "client", allowed: CLIENT_MAY_SEE, ...(await probe(client, path, othersData)) });
  }
  await clientCtx.close();

  // ---- a member of staff with one page, trying the rest ----
  const staffCtx = await browser.newContext();
  const staff = await staffCtx.newPage();
  await staff.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
  await signIn(staff, async (p) => {
    await p.fill('input[name="username"]', "testagent");
    await p.fill('input[name="password"]', PASS);
  });

  const clientData = [
    "SECRET-LEAD-TEST-ALPHA",
    "SECRET-CUSTOMER-TEST-ALPHA",
    "SECRET-LEAD-TEST-BETA",
    "SECRET-CUSTOMER-TEST-BETA",
  ];
  for (const path of [
    ...STAFF_MAY_SEE,
    "/admin/clients",
    "/admin/clients/test-alpha",
    "/admin/money",
    "/admin/health",
    "/admin/office",
    "/admin/staff",
    "/admin/settings",
    "/admin/emails",
    "/admin/leads",
  ]) {
    rows.push({ who: "staff", allowed: STAFF_MAY_SEE, ...(await probe(staff, path, clientData)) });
  }
  await staffCtx.close();

  // ---- nobody at all ----
  const outCtx = await browser.newContext();
  const out = await outCtx.newPage();
  for (const path of [
    "/admin",
    "/admin/clients",
    "/admin/prospects",
    "/admin/emails",
    "/admin/staff",
    "/portal",
    "/portal/customers",
    "/portal/invoices",
    "/api/cron/follow-ups",
    "/api/cron/find-and-scan",
  ]) {
    rows.push({ who: "nobody", allowed: new Set(), ...(await probe(out, path, clientData)) });
  }
  await outCtx.close();
  await browser.close();

  let problems = 0;
  console.log("WHO    | PATH                        | HTTP | SERVED | VERDICT");
  console.log("-".repeat(78));
  for (const r of rows) {
    const mayHave = r.allowed.has(r.path);
    const wrongly = r.served && !mayHave;
    const leaked = r.leaked.length > 0;
    if (wrongly || leaked) problems += 1;
    const verdict = leaked
      ? `LEAK: ${r.leaked.join(", ")}`
      : wrongly
        ? "SERVED TO THE WRONG ROLE"
        : mayHave
          ? r.served
            ? "ok (theirs)"
            : "BROKEN: refused a page they should have"
          : "ok (refused)";
    if (verdict.startsWith("BROKEN")) problems += 1;
    console.log(
      `${r.who.padEnd(6)} | ${r.path.padEnd(27)} | ${String(r.status).padEnd(4)} | ${String(
        r.served,
      ).padEnd(6)} | ${verdict}`,
    );
  }

  console.log(`\n${rows.length} addresses tried, ${problems} problem(s).`);
  process.exit(problems === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error(String(err.message || err));
  process.exit(2);
});
