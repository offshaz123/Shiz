import { getComeback, stopReminders } from "@/lib/checkout-leads";
import { clientIp, rateLimited } from "@/lib/places";

// The reminder email's link: gives back the saved basket while the
// "free delivery + free show plate" offer is open (lib/checkout-leads).
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const token = params.get("t") ?? "";
  if (rateLimited(`comeback:${clientIp(req)}`, 20)) return Response.json({ error: "Please try again in a minute." }, { status: 429 });
  // "Stop these reminders" in the emails.
  const stop = params.get("stop");
  if (stop !== null) {
    await stopReminders(stop).catch((err) => console.error("Stopping reminders failed", err));
    return new Response(
      `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Reminders stopped</title><body style="font:17px/1.6 Arial,sans-serif;max-width:520px;margin:15vh auto;padding:0 20px;text-align:center"><h1 style="font-size:26px">Done. No more reminders.</h1><p>We won't email you about your basket again.</p><p><a href="/">Back to PlatedUp</a></p></body>`,
      { headers: { "Content-Type": "text/html; charset=utf-8" } },
    );
  }
  try {
    const found = await getComeback(token);
    if (!found) return Response.json({ error: "This offer has ended or was already used." }, { status: 404 });
    const [user, domain] = found.email.split("@");
    return Response.json({
      items: found.items,
      until: found.until,
      emailHint: `${user.slice(0, 2)}***@${domain}`,
    });
  } catch (err) {
    console.error("Comeback lookup failed", err);
    return Response.json({ error: "Something went wrong." }, { status: 500 });
  }
}
