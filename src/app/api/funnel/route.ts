import { execute, isDbConfigured } from "@/lib/db";
import { clientIp, rateLimited } from "@/lib/places";
import { PLATE_KINDS, type PlateKind, isDetailStep, isFunnelStep, isSource } from "@/lib/sources";

// Counts a step towards a sale (plate builder, basket, checkout, pay) for
// Admin → Insights. Only numbers per day: nothing about the visitor is kept.
// The device and app come from the browser's name, read here and thrown away.
export async function POST(req: Request) {
  if (!isDbConfigured() || rateLimited(`funnel:${clientIp(req)}`, 30)) return new Response(null, { status: 204 });
  const ua = req.headers.get("user-agent") ?? "";
  if (/bot|crawl|spider|preview|lighthouse|headless/i.test(ua)) return new Response(null, { status: 204 });
  const [step, source, kindRaw] = (await req.text().catch(() => "")).trim().split(" ");
  if (!isDetailStep(step) || !(isSource(source) || source === "unknown")) return new Response(null, { status: 204 });
  const kind: PlateKind = (PLATE_KINDS as readonly string[]).includes(kindRaw) ? (kindRaw as PlateKind) : "legal";
  const device = /Mobi|Android|iPhone|iPad|iPod/i.test(ua) ? "phone" : "computer";
  const app = /musical_ly|Bytedance|TikTok/i.test(ua) ? "tiktok" : /Instagram/i.test(ua) ? "instagram" : /FBAN|FBAV|FB_IAB/i.test(ua) ? "facebook" : "browser";
  const day = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" });
  try {
    if (isFunnelStep(step))
      await execute("INSERT INTO funnel (day, source, step, count) VALUES (?, ?, ?, 1) ON DUPLICATE KEY UPDATE count = count + 1", [day, source, step]);
    await execute(
      "INSERT INTO funnel_detail (day, step, device, app, kind, count) VALUES (?, ?, ?, ?, ?, 1) ON DUPLICATE KEY UPDATE count = count + 1",
      [day, step, device, app, kind],
    );
  } catch (err) {
    console.error("Counting a funnel step failed", err);
  }
  return new Response(null, { status: 204 });
}
