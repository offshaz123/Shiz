import { NextResponse } from "next/server";
import { withDb } from "@/lib/db";
import { isOwnerBrowser } from "@/lib/admin-auth";

export const runtime = "nodejs";

/**
 * Records a page view.
 *
 * Deliberately anonymous: the path, where they came from, and the country
 * the CDN reports. No cookie, no identifier, nothing that survives the visit
 * and nothing that could be tied back to a person.
 *
 * That is a design decision, not an oversight. PECR's cookie rules bite when
 * you store or read something on someone's device; this stores nothing, so it
 * needs no banner and keeps working for the people who refuse one. It answers
 * the only question the admin page asks — "is anyone reading the pricing
 * page" — and nothing more.
 */

const MAX_PATH = 255;

/**
 * Phone, tablet or desktop.
 *
 * Read from the user-agent header the browser sends with every request
 * anyway. Nothing is stored on or read from the visitor's device to get
 * it, which is what PECR's cookie rules are about, so this keeps working
 * for the people who refuse the banner — and they are the ones Google
 * Analytics will never tell us anything about.
 *
 * Three buckets and no version numbers on purpose. "How many of them are
 * on a phone" is a question worth answering because it changes what the
 * site should look like; which build of Chrome they are on is not, and
 * collecting it would start turning an anonymous count into something
 * that could single somebody out.
 */
function deviceFrom(agent: string | null): string | null {
  if (!agent) return null;
  if (/\b(iPad|Tablet|Silk)\b/i.test(agent)) return "tablet";
  if (/Mobi|Android|iPhone|iPod|Windows Phone/i.test(agent)) return "phone";
  return "desktop";
}

/** Obvious junk, so a bot probing for /wp-admin doesn't fill the table. */
function looksReal(path: string): boolean {
  if (!path.startsWith("/")) return false;
  if (path.length > MAX_PATH) return false;
  return !/\.(php|asp|aspx|jsp|cgi|env|git|sql|bak)$/i.test(path);
}

export async function POST(request: Request) {
  // Reading your own site should not show up as traffic. A browser that has
  // logged into the admin page is the owner's and is left out.
  if (await isOwnerBrowser()) {
    return new NextResponse(null, { status: 204 });
  }

  const body = (await request.json().catch(() => null)) as
    | { path?: unknown; referrer?: unknown }
    | null;

  const path = typeof body?.path === "string" ? body.path.slice(0, MAX_PATH) : "";
  if (!looksReal(path)) {
    // Quietly accepted so a crawler learns nothing from the response.
    return new NextResponse(null, { status: 204 });
  }

  // Only the referring site, never the full URL — a referrer can carry search
  // terms and query strings we have no reason to keep.
  let referrer: string | null = null;
  if (typeof body?.referrer === "string" && body.referrer) {
    try {
      const host = new URL(body.referrer).hostname;
      referrer = host === new URL(request.url).hostname ? null : host.slice(0, 255);
    } catch {
      referrer = null;
    }
  }

  const country =
    request.headers.get("cf-ipcountry")?.slice(0, 2) ??
    request.headers.get("x-vercel-ip-country")?.slice(0, 2) ??
    null;

  await withDb(async (db) => {
    await db.execute(
      "INSERT INTO page_views (path, referrer, country, device) VALUES (?, ?, ?, ?)",
      [path, referrer, country, deviceFrom(request.headers.get("user-agent"))],
    );
  });

  return new NextResponse(null, { status: 204 });
}
