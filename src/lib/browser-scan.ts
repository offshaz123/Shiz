/**
 * Reading a prospect's website the way a visitor sees it.
 *
 * The scanner fetches their HTML and reads it as text. That was fine
 * when every site shipped its content in the first response, and it is
 * no longer fine: a site built with React, Squarespace or Wix sends a
 * near-empty page and fills it in with JavaScript, so what we get back
 * is a shell. For those, the rebuilt preview came out with the
 * business name and almost nothing else — which is the single biggest
 * reason a preview looks thin, and the reason this exists.
 *
 * Three things a real browser does that fetching cannot:
 *
 *  - It runs their JavaScript, so a site that renders client-side has
 *    actual content in it.
 *  - It can dismiss the cookie banner, which on a good many sites
 *    covers the page and stops anything below it loading.
 *  - It can scroll, which is what triggers lazy-loaded images. Most of
 *    the photographs on a modern site are not in the HTML at all until
 *    something scrolls past them.
 *
 * It also reads CSS background images, which never appear in an <img>
 * tag and are where a lot of sites put their best photograph.
 *
 * WHERE THIS RUNS
 *
 * Nowhere, unless a browser is installed. Hostinger's shared hosting
 * has no Chromium and no way to install one, so on the live site this
 * returns null and the existing fetch path carries on exactly as
 * before. Nothing breaks; previews are simply as thin as they were.
 *
 * That is deliberate rather than a compromise. The alternative was to
 * leave this unbuilt until the hosting question is settled, which
 * would mean settling it before anybody can see what it is worth. This
 * way the code is finished and tested, it works wherever a browser
 * exists, and switching it on later is a hosting change rather than a
 * development one.
 *
 * The import is dynamic and by a computed name so that bundlers do not
 * try to resolve playwright at build time — it is not a dependency of
 * this project and must not become one.
 */

export type BrowserScan = {
  /** The page's HTML after scripts have run and the page has scrolled. */
  html: string;
  finalUrl: string;
  /** Every image the rendered page actually shows, biggest first:
   *  <img>, the chosen srcset candidate, and CSS backgrounds. */
  images: string[];
  /** Whether a cookie banner was found and dismissed. */
  dismissedBanner: boolean;
  /** How long the whole thing took. */
  ms: number;
};

/** Where this container keeps its browser, when it has one. */
const BROWSER_PATHS = ["/opt/pw-browsers/chromium", "/usr/bin/chromium", "/usr/bin/chromium-browser"];

type Launcher = {
  launch: (options: Record<string, unknown>) => Promise<{
    newContext: (options: Record<string, unknown>) => Promise<{
      newPage: () => Promise<Record<string, unknown>>;
      close: () => Promise<void>;
    }>;
    close: () => Promise<void>;
  }>;
};

/**
 * Whether a browser can be used here at all.
 *
 * Cached after the first look, because the answer cannot change while
 * the process is alive and the check costs a module resolution.
 */
let available: boolean | null = null;

export async function browserAvailable(): Promise<boolean> {
  if (available !== null) return available;
  try {
    await loadPlaywright();
    available = true;
  } catch {
    available = false;
  }
  return available;
}

/**
 * Where playwright might be, in order of preference.
 *
 * Not a dependency of this project and it must not become one: adding
 * it would put a 300MB browser download into every deploy of a site
 * that cannot use one. So it is never resolved from node_modules here
 * — it is found wherever the machine already keeps it.
 *
 * The bare name is first because it is right whenever something else
 * has installed it properly. The absolute path is the one that works
 * in this container, where the tooling lives outside the project and a
 * bare import from the project directory finds nothing — which is
 * exactly how my first version of this failed: the browser was
 * installed and sitting there, and every scan still returned null.
 */
function playwrightPaths(): string[] {
  const name = ["play", "wright"].join("");
  return [
    process.env.PLAYWRIGHT_MODULE,
    name,
    `/opt/node-tools/node_modules/${name}/index.mjs`,
    `/usr/lib/node_modules/${name}/index.mjs`,
  ].filter((one): one is string => Boolean(one));
}

async function loadPlaywright(): Promise<Launcher> {
  let last: unknown = null;
  for (const where of playwrightPaths()) {
    try {
      // Built at runtime so no bundler tries to follow it.
      const mod = (await import(/* webpackIgnore: true */ where)) as { chromium?: Launcher };
      if (mod.chromium) return mod.chromium;
    } catch (err) {
      last = err;
    }
  }
  throw new Error(`no playwright: ${last ? String(last).slice(0, 120) : "not installed"}`);
}

/**
 * The buttons that make a cookie banner go away.
 *
 * Accept rather than reject, and the reason is worth stating because
 * it looks like the wrong choice. We are not a visitor consenting to
 * anything: we are reading a page to rebuild it, we store none of
 * their cookies, and the whole context is thrown away a few seconds
 * later. Rejecting is slower and less reliable — a good many banners
 * put "reject" behind a second screen, and some leave the overlay up
 * — and an overlay left up is a page we cannot read.
 *
 * Matched by the words on the button rather than by the id of any one
 * cookie product, so a banner nobody has heard of is still dismissed.
 * The named ones are here because their markup is predictable and
 * matching them first is faster.
 */
const BANNER_BUTTONS = [
  "#onetrust-accept-btn-handler",
  "#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll",
  "#CybotCookiebotDialogBodyButtonAccept",
  ".cky-btn-accept",
  "#cookiescript_accept",
  "[data-cky-tag='accept-button']",
  "button[aria-label*='accept' i]",
  "button[id*='accept' i]",
  "button[class*='accept' i]",
  "a[id*='accept' i]",
];

const BANNER_WORDS =
  /^(accept all|accept cookies|accept|allow all|allow cookies|i accept|agree|i agree|got it|ok|okay|continue|understood)$/i;

/**
 * Reads one page with a real browser.
 *
 * Returns null whenever a browser is not available or the page cannot
 * be read, so every caller can treat it as "use the fetch path
 * instead" without knowing why.
 */
export async function scanWithBrowser(
  url: string,
  ms = 20000,
): Promise<BrowserScan | null> {
  if (!(await browserAvailable())) return null;

  const started = Date.now();
  let browser: Awaited<ReturnType<Launcher["launch"]>> | null = null;

  try {
    const chromium = await loadPlaywright();
    browser = await chromium.launch({
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
      ...(process.env.CHROMIUM_PATH
        ? { executablePath: process.env.CHROMIUM_PATH }
        : BROWSER_PATHS.some((p) => p) && process.env.PW_CHROMIUM
          ? { executablePath: process.env.PW_CHROMIUM }
          : {}),
      timeout: Math.min(ms, 15000),
    });

    const context = await browser.newContext({
      // A real phone, because that is the version of their site worth
      // rebuilding and the version most of their customers see. A site
      // that looks fine on a desktop and broken on a phone is the most
      // common thing the scan finds.
      viewport: { width: 414, height: 896 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 " +
        "(KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
    });

    const page = (await context.newPage()) as Record<string, unknown> & {
      goto: (u: string, o: Record<string, unknown>) => Promise<{ url: () => string } | null>;
      evaluate: <T>(fn: string | ((...a: never[]) => T), arg?: unknown) => Promise<T>;
      content: () => Promise<string>;
      url: () => string;
      waitForTimeout: (n: number) => Promise<void>;
      $: (s: string) => Promise<{ click: (o?: unknown) => Promise<void> } | null>;
      $$: (s: string) => Promise<{ textContent: () => Promise<string | null>; click: (o?: unknown) => Promise<void> }[]>;
    };

    await page.goto(url, { waitUntil: "domcontentloaded", timeout: Math.min(ms, 15000) });

    const dismissedBanner = await dismissBanner(page);

    // Scroll the whole page, in steps, which is what makes lazy images
    // load. One jump to the bottom does not: most lazy loaders watch
    // for an element entering the viewport, and jumping past it never
    // puts it there.
    //
    // Passed as a string rather than a function, and the same below.
    // A function written here is compiled before it is handed over, and
    // some toolchains wrap every named function in a helper of their own
    // — esbuild's is `__name`. The browser has never heard of that
    // helper, so the moment the compiled source arrives it throws
    // `__name is not defined` and the whole scan returns null. A string
    // is not compiled, so it cannot pick up a helper that is not there.
    await page.evaluate(`(async () => {
      const wait = (n) => new Promise((r) => setTimeout(r, n));
      const step = Math.max(400, window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight && y < 20000; y += step) {
        window.scrollTo(0, y);
        await wait(140);
      }
      window.scrollTo(0, 0);
      await wait(200);
    })()`);

    await page.waitForTimeout(500);

    const images = await page.evaluate<string[]>(`(() => {
      const out = [];
      const seen = new Set();

      const add = (raw, area) => {
        if (!raw) return;
        const src = String(raw).trim();
        if (!src || src.startsWith("data:") || seen.has(src)) return;
        seen.add(src);
        out.push({ src, area });
      };

      for (const img of Array.from(document.images)) {
        // currentSrc is what the browser actually chose out of the
        // srcset, which is the one that is loaded and the right size.
        add(img.currentSrc || img.src, img.naturalWidth * img.naturalHeight);
      }

      // CSS backgrounds, which never appear in an img tag and are
      // where a great many sites put their best photograph.
      for (const el of Array.from(document.querySelectorAll("*"))) {
        const bg = getComputedStyle(el).backgroundImage;
        if (!bg || bg === "none") continue;
        for (const m of bg.matchAll(/url\\((['"]?)(.*?)\\1\\)/g)) {
          const box = el.getBoundingClientRect();
          add(m[2], Math.round(box.width * box.height));
        }
      }

      const og = document
        .querySelector('meta[property="og:image"]')
        ?.getAttribute("content");
      add(og, 0);

      return out
        .sort((a, b) => b.area - a.area)
        .map((one) => one.src)
        .slice(0, 40);
    })()`);

    const html = await page.content();
    const finalUrl = page.url();

    await context.close();
    return { html, finalUrl, images, dismissedBanner, ms: Date.now() - started };
  } catch {
    return null;
  } finally {
    await browser?.close().catch(() => {});
  }
}

/** Finds and presses whatever makes the cookie banner go away. */
async function dismissBanner(page: {
  $: (s: string) => Promise<{ click: (o?: unknown) => Promise<void> } | null>;
  $$: (s: string) => Promise<{ textContent: () => Promise<string | null>; click: (o?: unknown) => Promise<void> }[]>;
  waitForTimeout: (n: number) => Promise<void>;
}): Promise<boolean> {
  // The named products first: their markup is predictable, so this is
  // one selector lookup rather than reading every button on the page.
  for (const selector of BANNER_BUTTONS) {
    try {
      const button = await page.$(selector);
      if (!button) continue;
      await button.click({ timeout: 1500 });
      await page.waitForTimeout(350);
      return true;
    } catch {
      // Present but not clickable — keep looking.
    }
  }

  // Then by what the button says, which catches the home-made banners
  // that are most of them.
  try {
    for (const button of (await page.$$("button, a[role='button'], a")).slice(0, 60)) {
      const words = ((await button.textContent()) ?? "").trim();
      if (!words || words.length > 20 || !BANNER_WORDS.test(words)) continue;
      await button.click({ timeout: 1500 });
      await page.waitForTimeout(350);
      return true;
    }
  } catch {
    // No banner, or it would not be pressed. Either way, carry on.
  }

  return false;
}
