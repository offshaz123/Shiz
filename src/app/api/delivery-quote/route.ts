import { packlinkQuote } from "@/lib/packlink";
import { clientIp, rateLimited } from "@/lib/places";
import { type CartItem, sanitiseItem } from "@/lib/plates";
import { countryName, flatInternational, internationalPrice, isCountry } from "@/lib/shipping";

// The checkout asks this for the delivery price to an address abroad. The
// order is priced again on the server when it's placed (api/order).
export async function POST(req: Request) {
  if (rateLimited(`quote:${clientIp(req)}`, 20)) return Response.json({ error: "Please wait a minute and try again." }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  const country = String(body.country ?? "");
  const postcode = String(body.postcode ?? "").trim().slice(0, 12);
  const flat = flatInternational(country);
  if (flat) return Response.json({ price: flat, name: `International Tracked (${countryName(country)})` });
  const items = (Array.isArray(body.items) ? body.items.slice(0, 20) : []).map(sanitiseItem).filter((i: CartItem | null): i is CartItem => i !== null);
  if (!isCountry(country) || country === "GB" || postcode.length < 3 || !items.length)
    return Response.json({ error: "Add the postcode to see the delivery price." }, { status: 400 });
  try {
    const quote = await packlinkQuote(country, postcode, items);
    if (quote === null) return Response.json({ error: "We couldn't price delivery to that address. Check the postcode, or message us on WhatsApp." }, { status: 404 });
    return Response.json({ price: internationalPrice(quote), name: `International Tracked (${countryName(country)})` });
  } catch (err) {
    console.error(`Delivery quote for ${country} failed`, err);
    return Response.json({ error: "We couldn't price delivery right now. Please try again, or message us on WhatsApp." }, { status: 502 });
  }
}
