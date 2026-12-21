import { isValidEmail, isValidPhone } from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { sendToShop } from "@/lib/mail";
import { clientIp, rateLimited } from "@/lib/places";
import { cleanShowText, formatReg, isValidReg } from "@/lib/plates";
import { notifyShop } from "@/lib/push";
import { addRegRequest } from "@/lib/reg-requests";

const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

// "Find my reg" on /private-plates: a customer asks us for the price of the
// registration they want. We check it and get back to them.
export async function POST(req: Request) {
  if (rateLimited(`reg-request:${clientIp(req)}`, 6))
    return Response.json({ error: "Too many tries. Please wait a minute and try again." }, { status: 429 });
  if (!isDbConfigured()) return Response.json({ error: "This isn't available right now. Please WhatsApp us." }, { status: 503 });
  const b = await req.json().catch(() => ({}));
  const typed = cleanShowText(clip(b.reg, 20).toUpperCase()).trim();
  const reg = isValidReg(typed) ? formatReg(typed) : typed;
  const name = clip(b.name, 120);
  const email = clip(b.email, 190).toLowerCase();
  const phone = clip(b.phone, 40) || null;
  const budget = clip(b.budget, 40) || null;
  const notes = clip(b.notes, 500) || null;
  if (reg.replace(/\s/g, "").length < 1) return Response.json({ error: "Type the registration or word you're looking for." }, { status: 400 });
  if (!name) return Response.json({ error: "Please add your name." }, { status: 400 });
  if (!isValidEmail(email)) return Response.json({ error: "Please add a valid email so we can send you the price." }, { status: 400 });
  if (phone && !isValidPhone(phone)) return Response.json({ error: "Please check your phone number." }, { status: 400 });

  let saved;
  try {
    saved = await addRegRequest({ reg, name, email, phone, budget, notes });
  } catch (err) {
    console.error("Saving reg request failed", err);
    return Response.json({ error: "We couldn't send that. Please try again or WhatsApp us." }, { status: 500 });
  }
  if (saved.isNew) {
    await notifyShop({ title: `🔎 Price wanted: ${reg}`, body: `${name} wants ${reg}${budget ? ` (budget ${budget})` : ""}`, url: "/admin/listings", tag: `regreq-${saved.id}` }).catch(() => {});
    await sendToShop({
      subject: `Reg price request: ${reg}`,
      text: [
        `${name} wants the price for ${reg}.`,
        budget ? `Budget: ${budget}` : "",
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : "",
        notes ? `\n${notes}` : "",
        "\nCheck it, reply with your price, and mark it in Admin → Sell & value → Price requests.",
      ]
        .filter(Boolean)
        .join("\n"),
      replyTo: email,
    }).catch((err) => console.error("Reg request email failed", err));
  }
  return Response.json({ ok: true, reg });
}
