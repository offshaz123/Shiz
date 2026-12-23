import { execute, isDbConfigured } from "@/lib/db";
import { clientIp, rateLimited } from "@/lib/places";
import { LEAVE_REASONS } from "@/lib/sources";

// Basket: "What's stopping you today?" One number per reason per day.
export async function POST(req: Request) {
  if (!isDbConfigured() || rateLimited(`why:${clientIp(req)}`, 5)) return new Response(null, { status: 204 });
  const reason = (await req.text().catch(() => "")).trim();
  if (!(reason in LEAVE_REASONS)) return new Response(null, { status: 204 });
  const day = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" });
  try {
    await execute("INSERT INTO leave_reasons (day, reason, count) VALUES (?, ?, 1) ON DUPLICATE KEY UPDATE count = count + 1", [day, reason]);
  } catch (err) {
    console.error("Counting a leaving reason failed", err);
  }
  return new Response(null, { status: 204 });
}
