/**
 * Everything that can be checked about the public site by looking at it.
 *
 * Crawls every public page in a real browser and reports: dead links,
 * broken images, JavaScript errors, failed and slow requests, missing or
 * duplicated H1s, missing titles and descriptions, images with no alt
 * text, leftover placeholder text, and layouts that overflow sideways at
 * phone, tablet, laptop and desktop widths.
 *
 * It only reads. Forms are not submitted — a crawler that posts the
 * contact form sends real email to the office, and the brief is explicit
 * that nothing real gets contacted during testing. Forms are checked
 * separately and deliberately.
 *
 *   node scripts/check-public-site.mjs [base-url]
 *
 * Exits non-zero if anything in the "must fix" column is found.
 */

import { chromium } from "/opt/node-tools/node_modules/playwright/index.mjs";

const BASE = (process.argv[2] || "http://127.0.0.1:3101").replace(/\/$/, "");

/** The widths the brief asks for. */
const WIDTHS = [
  { w: 375, h: 812, name: "mobile" },
  { w: 768, h: 1024, name: "tablet" },
  { w: 1280, h: 900, name: "laptop" },
  { w: 1440, h: 900, name: "desktop" },
];

/** Text that should never survive to a live page. */
const PLACEHOLDERS = [
  "lorem ipsum",
  "your text here",
  "placeholder",
  "tbc",
  "todo",
  "xxx",
  "example.com",
  "[insert",
  "<insert",
];

/** Pages worth crawling. Dynamic ones get one real example each. */
async function discover(page) {
  const seeds = [
    "/",
    "/about",
    "/services",
    "/pricing",
    "/contact",
    "/blog",
    "/case-studies",
    "/industries",
    "/locations",
    "/marketing-for",
    "/free-audit",
    "/scan",
    "/demo",
    "/leave-a-review",
    "/privacy",
    "/thank-you",
  ];
  const found = new Set(seeds);

  // Follow one level of internal links so the [slug] pages are covered by
  // real examples rather than guesses.
  for (const path of seeds) {
    const res = await page.goto(BASE + path, { waitUntil: "domcontentloaded" }).catch(() => null);
    if (!res || res.status() >= 400) continue;
    const links = await page
      .$$eval("a[href]", (els) => els.map((e) => e.getAttribute("href") || ""))
      .catch(() => []);
    for (const href of links) {
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      const clean = href.split("#")[0].split("?")[0];
      if (!clean || clean.startsWith("/admin") || clean.startsWith("/portal")) continue;
      if (clean.startsWith("/api")) continue;
      found.add(clean);
    }
  }
  return [...found].sort();
}

/** Files rather than pages: no H1, no layout, nothing to check here. */
function isDocument(path) {
  return /\.(xml|txt|json|ico|webmanifest)$/i.test(path);
}

async function checkPage(browser, path) {
  const issues = [];
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  const failedRequests = [];
  const slowRequests = [];

  page.on("pageerror", (e) => consoleErrors.push(String(e).slice(0, 200)));
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text().slice(0, 200));
  });
  page.on("requestfailed", (r) => {
    const why = r.failure()?.errorText || "";
    // A cancelled prefetch is not a failure worth reporting.
    if (/ERR_ABORTED|net::ERR_CACHE/.test(why)) return;
    failedRequests.push(`${r.url().slice(0, 100)} (${why})`);
  });
  page.on("response", (r) => {
    const t = r.request().timing();
    if (t && t.responseEnd > 1000) {
      slowRequests.push(`${r.url().slice(0, 80)} ${Math.round(t.responseEnd)}ms`);
    }
  });

  const started = Date.now();
  const res = await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 45000 }).catch(() => null);
  const loadMs = Date.now() - started;
  const status = res ? res.status() : 0;

  if (!res || status >= 400) {
    issues.push({ level: "must", what: `page returned ${status}` });
    await ctx.close();
    return { path, status, loadMs, issues, consoleErrors, failedRequests, slowRequests };
  }

  // ---- head of the document ----
  const head = await page.evaluate(() => ({
    title: document.title || "",
    description:
      document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
    ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute("content") || "",
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
    h1s: [...document.querySelectorAll("h1")].map((h) => (h.textContent || "").trim()),
  }));

  if (!head.title) issues.push({ level: "must", what: "no page title" });
  else if (head.title.length > 65)
    issues.push({ level: "nice", what: `title is ${head.title.length} characters` });
  if (!head.description) issues.push({ level: "should", what: "no meta description" });
  else if (head.description.length < 70 || head.description.length > 165)
    issues.push({
      level: "nice",
      what: `meta description is ${head.description.length} characters`,
    });
  if (!head.ogImage) issues.push({ level: "should", what: "no Open Graph image" });
  if (head.h1s.length === 0) issues.push({ level: "must", what: "no H1" });
  if (head.h1s.length > 1)
    issues.push({ level: "should", what: `${head.h1s.length} H1s: ${head.h1s.join(" | ").slice(0, 80)}` });

  // ---- images ----
  const images = await page.evaluate(() =>
    [...document.querySelectorAll("img")].map((img) => ({
      src: img.currentSrc || img.src || "",
      alt: img.getAttribute("alt"),
      broken: img.complete && img.naturalWidth === 0,
      decorative: img.getAttribute("aria-hidden") === "true" || img.getAttribute("role") === "presentation",
    })),
  );
  for (const img of images) {
    if (img.broken) issues.push({ level: "must", what: `broken image: ${img.src.slice(0, 90)}` });
    if (img.alt === null && !img.decorative)
      issues.push({ level: "should", what: `image with no alt: ${img.src.slice(0, 70)}` });
  }

  // ---- dead links ----
  const links = await page.$$eval("a", (els) =>
    els.map((e) => ({ href: e.getAttribute("href") || "", text: (e.textContent || "").trim().slice(0, 40) })),
  );
  for (const l of links) {
    if (l.href === "#" || l.href === "" || l.href === "javascript:void(0)") {
      issues.push({ level: "should", what: `dead link "${l.text || "(no text)"}" href="${l.href}"` });
    }
  }

  // ---- placeholder text ----
  // innerText rather than textContent, because textContent runs blocks
  // together with no separator: a paragraph ending "turn up to" followed
  // by a heading "Do they help you rank?" came out as "todo" and was
  // reported as leftover placeholder text on a finished blog post.
  const body = (await page.evaluate(() => document.body.innerText || "")).toLowerCase();
  for (const word of PLACEHOLDERS) {
    const whole = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`);
    if (whole.test(body)) issues.push({ level: "should", what: `placeholder text: "${word}"` });
  }

  // ---- layout at every width ----
  //
  // Two checks, because one of them is not enough. Measuring
  // documentElement.scrollWidth finds a page you can drag sideways,
  // and misses the worse case: content that runs past the edge inside
  // a container with overflow-hidden. That is what was happening on
  // the homepage — the hero headline and paragraph ended 35px past the
  // right edge of a 375px phone and were simply cut off, with no
  // sideways scroll and nothing for a scrollWidth check to see. Only a
  // screenshot showed it.
  //
  // So text and buttons are measured individually. Decorative things
  // are meant to bleed past the edge and are skipped by looking only
  // at elements that carry their own words.
  for (const { w, h, name } of WIDTHS) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(250);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    if (overflow > 2) {
      issues.push({ level: "must", what: `${name} (${w}px): page scrolls sideways by ${overflow}px` });
    }

    const clipped = await page.evaluate(() => {
      const vw = window.innerWidth;
      const out = [];
      const wanted = "h1,h2,h3,h4,p,li,a,button,label,input,textarea,td,th,figcaption,blockquote";
      for (const el of document.querySelectorAll(wanted)) {
        const text = (el.textContent || "").trim();
        if (!text) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        // Only direct text holders, so a wide wrapper is not reported
        // once for every word inside it.
        const ownText = [...el.childNodes].some(
          (n) => n.nodeType === 3 && (n.textContent || "").trim().length > 0,
        );
        if (!ownText) continue;
        // Two things are meant to run past the edge and are not
        // clipped text: a sideways scroller you swipe, and a marquee
        // that slides. A marquee is a track wider than its clipping
        // parent with an animation moving it, which is exactly what
        // "text cut off" looks like from the outside — so it has to
        // be recognised rather than reported.
        let intentional = false;
        for (let up = el.parentElement; up && up !== document.body; up = up.parentElement) {
          const style = getComputedStyle(up);
          const swipeable =
            (style.overflowX === "auto" || style.overflowX === "scroll") &&
            up.scrollWidth > up.clientWidth + 2;
          // A marquee splits the two halves across two elements: the
          // outer one clips, the inner track is wider than it and
          // carries the animation. Checking for both on the same
          // element finds neither.
          const sliding =
            style.overflowX === "hidden" &&
            up.scrollWidth > up.clientWidth + 2 &&
            [...up.children].some((kid) => getComputedStyle(kid).animationName !== "none");
          if (swipeable || sliding) {
            intentional = true;
            break;
          }
        }
        if (intentional) continue;
        if (r.right > vw + 2 || r.left < -2) {
          out.push(`<${el.tagName.toLowerCase()}> "${text.slice(0, 40)}" ends at ${Math.round(r.right)}`);
        }
      }
      return out.slice(0, 3);
    });
    for (const c of clipped) {
      issues.push({ level: "must", what: `${name} (${w}px): text cut off — ${c}` });
    }
  }

  if (loadMs > 3000) issues.push({ level: "nice", what: `took ${loadMs}ms to settle` });
  for (const e of consoleErrors) issues.push({ level: "must", what: `console error: ${e}` });
  for (const f of failedRequests) issues.push({ level: "must", what: `failed request: ${f}` });

  await ctx.close();
  return { path, status, loadMs, issues, links: links.length, images: images.length };
}

async function main() {
  const browser = await chromium.launch({ args: ["--no-sandbox"] });
  const finder = await browser.newPage();
  const paths = await discover(finder);
  await finder.close();

  const pages = paths.filter((p) => !isDocument(p));
  console.log(`Checking ${pages.length} public pages at ${BASE}\n`);

  const all = [];
  for (const path of paths.filter((p) => !isDocument(p))) {
    const result = await checkPage(browser, path);
    all.push(result);
    const must = result.issues.filter((i) => i.level === "must").length;
    const should = result.issues.filter((i) => i.level === "should").length;
    const mark = must ? "FAIL" : should ? "warn" : "ok  ";
    console.log(
      `${mark} ${String(result.status).padEnd(4)} ${String(result.loadMs + "ms").padEnd(8)} ${path}`,
    );
    for (const i of result.issues) {
      console.log(`       ${i.level === "must" ? "!" : i.level === "should" ? "-" : "."} ${i.what}`);
    }
  }

  await browser.close();

  const musts = all.flatMap((r) => r.issues.filter((i) => i.level === "must"));
  const shoulds = all.flatMap((r) => r.issues.filter((i) => i.level === "should"));
  console.log(
    `\n${pages.length} pages. ${musts.length} must-fix, ${shoulds.length} should-fix, ` +
      `${all.flatMap((r) => r.issues).length - musts.length - shoulds.length} minor.`,
  );
  process.exit(musts.length === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
