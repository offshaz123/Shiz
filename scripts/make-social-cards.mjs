/**
 * TikTok and Instagram cards, rendered from real client results.
 *
 * Walid wants to start posting and has nothing to post. He also has
 * eleven real campaigns with real numbers sitting in the case studies,
 * which is the only material these are allowed to use: the standing
 * rule on this project is that no number anywhere is invented, and a
 * social post is the easiest place in the world to break that rule and
 * the worst place to be caught doing it.
 *
 * So every figure on every card is read out of src/content/case-studies.ts
 * at render time. Change a number there and the card changes. There is
 * no way to type a figure into this file, which is deliberate.
 *
 * Rendered as HTML and screenshotted at 1080x1920 rather than drawn,
 * because a card is a layout problem and HTML is the tool for layout
 * problems: real font kerning, real text wrapping, and a change is one
 * line rather than a recalculation of every coordinate below it.
 *
 *   node scripts/make-social-cards.mjs [outDir]
 *
 * Writes a PNG per card plus captions.txt with the caption and hook
 * for each, ready to paste.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "/opt/node-tools/node_modules/playwright/index.mjs";

const OUT = process.argv[2] || "social-cards";

/** Read from the site's own content so a card can never drift from it. */
const { clientResults } = await import("../src/content/case-studies.ts");

const BRAND = {
  pink: "#ec4899",
  violet: "#a855f7",
  orange: "#fb923c",
  bg: "#0a0a0c",
};

/**
 * The one figure a card leads on.
 *
 * Cost per lead where it is strikingly low, because that is the number
 * a business owner feels immediately — everybody has an opinion about
 * what a lead should cost. Otherwise the lead count, which is the
 * plainest proof of volume.
 */
function headline(result) {
  const stats = result.stats ?? [];
  const cost = stats.find((s) => /cost per (lead|enquiry)/i.test(s.label));
  const leads = stats.find((s) => /leads generated|enquiries/i.test(s.label));
  const cheap = cost && Number(String(cost.value).replace(/[^\d.]/g, "")) < 3;

  if (cheap && cost) {
    return { big: cost.value, under: "per lead", kicker: leads ? `${leads.value} leads` : "" };
  }
  if (leads) {
    return { big: leads.value, under: "leads generated", kicker: cost ? `at ${cost.value} each` : "" };
  }
  const first = stats[0];
  return { big: first?.value ?? "", under: first?.label ?? "", kicker: "" };
}

function card(result) {
  const { big, under, kicker } = headline(result);
  const rest = (result.stats ?? []).slice(0, 4);

  return `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800;900&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1920px; background: ${BRAND.bg}; color: #fff;
    font-family: Inter, system-ui, sans-serif; overflow: hidden; position: relative; }

  /* The brand gradient as a soft field rather than a hard band: a
     phone screen in a feed is seen for about a second, and a big
     soft colour reads faster than a detailed one. */
  .glow { position: absolute; border-radius: 50%; filter: blur(120px); opacity: .55; }
  .g1 { width: 900px; height: 900px; top: -220px; left: -200px;
        background: radial-gradient(circle, ${BRAND.violet}, transparent 70%); }
  .g2 { width: 820px; height: 820px; bottom: -180px; right: -180px;
        background: radial-gradient(circle, ${BRAND.orange}, transparent 70%); }
  .g3 { width: 700px; height: 700px; top: 760px; left: 300px;
        background: radial-gradient(circle, ${BRAND.pink}, transparent 70%); opacity: .4; }

  .grid { position: absolute; inset: 0;
    background-image: linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
    background-size: 90px 90px; }

  /* TikTok puts its own furniture over the card: buttons down the
     right, the caption and handle across the bottom. So the padding
     is uneven on purpose — nothing that matters sits in the bottom
     320px or the right 180px, and the card still looks composed when
     that chrome is not there, as on Instagram. */
  .inner { position: relative; height: 100%; display: flex; flex-direction: column;
    padding: 120px 80px 320px; }

  .eyebrow { font-size: 26px; font-weight: 700; letter-spacing: .22em;
    text-transform: uppercase; color: rgba(255,255,255,.62); }

  .client { margin-top: 34px; font-size: 76px; font-weight: 800; line-height: 1.02;
    letter-spacing: -.025em; }
  .sector { margin-top: 20px; font-size: 30px; font-weight: 400; line-height: 1.4;
    color: rgba(255,255,255,.62); max-width: 760px; }

  /* Sized to the longest figure rather than fixed, so "£15,638.75"
     and "£1.86" both fill the width instead of one of them running
     off the edge. */
  .big { margin-top: 90px; font-size: 230px; font-weight: 900; line-height: .86;
    letter-spacing: -.045em;
    background: linear-gradient(100deg, ${BRAND.violet}, ${BRAND.pink} 48%, ${BRAND.orange});
    -webkit-background-clip: text; background-clip: text; color: transparent; }
  .under { margin-top: 18px; font-size: 48px; font-weight: 700; }
  .kicker { margin-top: 12px; font-size: 32px; color: rgba(255,255,255,.66); }

  .stats { margin-top: 76px; display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
  .stat { border: 1px solid rgba(255,255,255,.14); border-radius: 26px; padding: 30px 32px;
    background: rgba(255,255,255,.04); }
  .stat .v { font-size: 42px; font-weight: 800; letter-spacing: -.02em; }
  .stat .l { margin-top: 8px; font-size: 24px; color: rgba(255,255,255,.6); }

  .foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; }
  .mark { font-size: 32px; font-weight: 800; letter-spacing: -.01em; }
  .mark span { background: linear-gradient(100deg, ${BRAND.violet}, ${BRAND.orange});
    -webkit-background-clip: text; background-clip: text; color: transparent; }
  .site { font-size: 27px; color: rgba(255,255,255,.55); }
</style></head>
<body>
  <div class="glow g1"></div><div class="glow g2"></div><div class="glow g3"></div>
  <div class="grid"></div>
  <div class="inner">
    <div class="eyebrow">Real campaign &middot; real numbers</div>
    <div class="client">${result.client}</div>
    <div class="sector">${result.sector ?? ""}</div>

    <div class="big" style="font-size:${big.length > 7 ? 150 : big.length > 5 ? 185 : 230}px">${big}</div>
    <div class="under">${under}</div>
    ${kicker ? `<div class="kicker">${kicker}</div>` : ""}

    <div class="stats">
      ${rest
        .map((s) => `<div class="stat"><div class="v">${s.value}</div><div class="l">${s.label}</div></div>`)
        .join("")}
    </div>

    <div class="foot">
      <div class="mark">SHAZ <span>MARKETING</span></div>
      <div class="site">shazmarketing.com</div>
    </div>
  </div>
</body></html>`;
}

/**
 * The caption, written around the one thing that makes the post work:
 * a number somebody can argue with. "We got great results" is scrolled
 * past; "£1.86 a lead" gets a comment saying that is impossible, and a
 * comment is the whole point.
 */
function caption(result) {
  const { big, under } = headline(result);
  const leads = (result.stats ?? []).find((s) => /leads generated|enquiries/i.test(s.label));
  const spend = (result.stats ?? []).find((s) => /spend/i.test(s.label));

  const hooks = [
    `${big} ${under}. Here's exactly how.`,
    `Everyone says ads don't work for ${(result.sector ?? "this").split("—")[0].trim().toLowerCase()}. ${big} ${under}.`,
    `What ${spend ? spend.value : "an ad budget"} actually bought.`,
  ];

  return {
    hook: hooks[Math.floor(Math.random() * hooks.length)],
    caption:
      `${result.client} — ${result.sector ?? ""}\n\n` +
      (leads ? `${leads.value} leads` : "") +
      (spend ? `, ${spend.value} spent` : "") +
      `. Real campaign, real numbers, nothing rounded up.\n\n` +
      `We run Meta, Instagram and Google ads for businesses in the UK and the US, build the websites they land on, and put every enquiry in one place so none go unanswered.\n\n` +
      `Free website preview at shazmarketing.com — no obligation.\n\n` +
      `#smallbusinessuk #metaads #googleads #leadgeneration #marketingagency #${(result.sector ?? "business").split(" ")[0].toLowerCase().replace(/[^a-z]/g, "")}`,
  };
}

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });

const notes = [];
let n = 0;

for (const result of clientResults) {
  if (!result.stats?.length) continue;
  n += 1;
  const file = `${String(n).padStart(2, "0")}-${result.client.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
  await page.setContent(card(result), { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${file}` });

  const { hook, caption: text } = caption(result);
  notes.push(`=== ${file}\nON-SCREEN HOOK (first 2 seconds):\n  ${hook}\n\nCAPTION:\n${text}\n`);
  console.log("made", file);
}

writeFileSync(`${OUT}/captions.txt`, notes.join("\n"));
console.log(`\n${n} cards and captions.txt written to ${OUT}/`);
await browser.close();
