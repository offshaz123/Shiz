import { isDbConfigured } from "@/lib/db";
import { addListing } from "@/lib/reg-listings";
import { sendToShop } from "@/lib/mail";
import { clientIp, rateLimited } from "@/lib/places";
import { formatReg, isValidReg, money } from "@/lib/plates";
import { notifyShop } from "@/lib/push";

const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

// Sell & value form (/sell-plate): saves the registration for the shop to
// value in Admin → Sell & value, and tells the shop straight away.
export async function POST(req: Request) {
  if (rateLimited(`sell:${clientIp(req)}`, 5))
    return Response.json({ error: "Too many tries. Please wait a minute and try again." }, { status: 429 });
  if (!isDbConfigured()) return Response.json({ error: "This isn't available right now. Please WhatsApp us." }, { status: 503 });
  const b = await req.json().catch(() => ({}));
  const reg = formatReg(clip(b.reg, 12));
  const name = clip(b.name, 100);
  const email = clip(b.email, 190).toLowerCase();
  const phone = clip(b.phone, 40);
  const notes = clip(b.notes, 1000);
  const wants = b.wants === "value" ? "value" : "sell";
  const held_on = b.held_on === "certificate" ? "certificate" : "vehicle";
  const pounds = Number(String(b.asking ?? "").replace(/[£,\s]/g, ""));
  const asking = Number.isFinite(pounds) && pounds > 0 && pounds < 10_000_000 ? Math.round(pounds * 100) : null;
  if (!isValidReg(reg)) return Response.json({ error: "Please type a real UK registration, e.g. AB12 CDE or K1 NGS." }, { status: 400 });
  if (!name || !/^\S+@\S+\.\S+$/.test(email))
    return Response.json({ error: "Please fill in your name and email so we can send your valuation." }, { status: 400 });

  try {
    await addListing({ reg, wants, asking, held_on, name, email, phone: phone || null, notes: notes || null });
  } catch (err) {
    console.error("Saving plate listing failed", err);
    return Response.json({ error: "We couldn't save that. Please try again or WhatsApp us." }, { status: 500 });
  }
  const what = wants === "sell" ? "wants to sell" : "wants a valuation for";
  await notifyShop({ title: `🔖 ${reg}: ${wants === "sell" ? "sell" : "valuation"}`, body: `${name} ${what} ${reg}`, url: "/admin/listings", tag: `sell-${reg}` }).catch(
    () => {},
  );
  await sendToShop({
    subject: `Sell & value: ${reg} (${wants === "sell" ? "sell" : "valuation"})`,
    text: [
      `${name} ${what} ${reg}.`,
      `Held on: ${held_on === "certificate" ? "retention certificate" : "a vehicle"}`,
      asking ? `Hoping for: ${money(asking)}` : "",
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "",
      notes ? `\n${notes}` : "",
      "\nValue it and list it in Admin → Sell & value.",
    ]
      .filter(Boolean)
      .join("\n"),
    replyTo: email,
  }).catch((err) => console.error("Sell & value email failed", err));
  return Response.json({ ok: true, reg });
}
