import { isValidEmail } from "@/lib/auth";
import { saveCheckoutLead } from "@/lib/checkout-leads";
import { isDbConfigured } from "@/lib/db";
import { clientIp, rateLimited } from "@/lib/places";

// The checkout page sends the email and basket once the email is typed, so a
// visitor who leaves before paying can get one reminder (lib/checkout-leads).
export async function POST(req: Request) {
  if (!isDbConfigured()) return Response.json({ ok: false });
  if (rateLimited(`lead:${clientIp(req)}`, 10)) return Response.json({ ok: false }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  if (!isValidEmail(email) || !Array.isArray(body.items)) return Response.json({ ok: false }, { status: 400 });
  try {
    await saveCheckoutLead(email, String(body.name ?? "").trim().slice(0, 190), String(body.phone ?? "").trim().slice(0, 40), body.items);
  } catch (err) {
    console.error("Saving checkout lead failed", err);
  }
  return Response.json({ ok: true });
}
