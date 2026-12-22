import { getComeback } from "@/lib/checkout-leads";
import { clientIp, rateLimited } from "@/lib/places";

// The reminder email's link: gives back the saved basket while the
// "free delivery + free show plate" offer is open (lib/checkout-leads).
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("t") ?? "";
  if (rateLimited(`comeback:${clientIp(req)}`, 20)) return Response.json({ error: "Please try again in a minute." }, { status: 429 });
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
