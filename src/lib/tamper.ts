import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { sendToShop } from "./mail";
import { notifyShop } from "./push";
import { site } from "./site";

// The hack alarm. In December the hosting account was broken into through
// another website on it, and files were put in this site's public_html that
// showed Japanese spam to Google and an error page to customers.
//
// On Hostinger the real site runs from hbuilds/; public_html should only ever
// hold the .htaccess that Hostinger writes to start it. Every 5 minutes this
// checks (1) that nothing else has appeared there or been added to that
// .htaccess, and (2) that Google is shown the PlatedUp home page. If not, the
// shop's phones and inbox are alerted straight away.

// .htaccess lines Hostinger writes; anything else (a RewriteRule sending
// visitors to index.php, for example) wasn't put there by us.
const HOSTINGER_LINE = /^\s*(#.*|Passenger\w+ .*|SetEnv \w+ .*)?\s*$/;

// Finds public_html next to the hbuilds folder the app runs from.
function publicHtml() {
  if (process.env.SITE_PUBLIC_HTML) return process.env.SITE_PUBLIC_HTML;
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    if (existsSync(join(dir, "public_html")) && existsSync(join(dir, "hbuilds"))) return join(dir, "public_html");
    const up = dirname(dir);
    if (up === dir) break;
    dir = up;
  }
  return null;
}

export type TamperResult = { checked: boolean; problems: string[] };

export async function checkForTampering(): Promise<TamperResult> {
  const problems: string[] = [];
  const root = publicHtml();
  if (root) {
    const names = await readdir(root);
    const extra = names.filter((n) => n !== ".htaccess");
    if (extra.length) problems.push(`Unexpected files on the website: ${extra.slice(0, 10).join(", ")}${extra.length > 10 ? ` and ${extra.length - 10} more` : ""}`);
    if (names.includes(".htaccess")) {
      const bad = (await readFile(join(root, ".htaccess"), "utf8")).split("\n").filter((l) => !HOSTINGER_LINE.test(l));
      if (bad.length) problems.push(`The website's .htaccess has lines that weren't put there by Hostinger: ${bad.slice(0, 3).join(" | ").slice(0, 200)}`);
    }
  }
  // What Google sees: hacks like this one show spam only to Google.
  try {
    const res = await fetch(`${site.url}/?hack-check=${Date.now()}`, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" },
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    const html = await res.text();
    if (!res.ok || !html.includes(site.name) || /lang="ja"/i.test(html))
      problems.push(`Google isn't being shown the PlatedUp home page (status ${res.status}).`);
  } catch {
    // The site not answering is a separate problem (UptimeRobot watches that).
  }
  return { checked: Boolean(root), problems };
}

// Alerts once per new set of problems, and again if they change.
let lastAlert = "";

export async function runHackAlarm() {
  const { problems } = await checkForTampering();
  const key = problems.join("\n");
  if (!problems.length) {
    lastAlert = "";
    return;
  }
  if (key === lastAlert) return;
  lastAlert = key;
  console.error("HACK ALARM", problems);
  await Promise.allSettled([
    notifyShop({ title: "🚨 Website may be hacked", body: problems[0].slice(0, 180), url: "/admin", tag: "hack-alarm" }),
    sendToShop({
      subject: "🚨 URGENT: platedup.co.uk may have been hacked",
      text: [
        "The website's hack alarm found:",
        "",
        ...problems.map((p) => `- ${p}`),
        "",
        "What to do now:",
        "1. Pause Google Ads.",
        "2. In hPanel, open platedup.co.uk > File Manager > public_html. Only .htaccess should be there: delete anything else.",
        "3. Redeploy the site (Websites > platedup.co.uk > Deployments).",
        "4. Change the Hostinger password.",
      ].join("\n"),
    }),
  ]);
}
