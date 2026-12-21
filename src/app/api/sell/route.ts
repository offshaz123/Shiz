import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { sendToShop } from "@/lib/mail";
import { clientIp, rateLimited } from "@/lib/places";
import { formatReg, isValidReg, money } from "@/lib/plates";
import { notifyShop } from "@/lib/push";
import { parsePrice } from "@/lib/plate-value";
import { MAX_LISTINGS_PER_ACCOUNT, addListing, listedByOther } from "@/lib/reg-listings";

const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

// Sell & Value (on /private-plates): a logged-in customer lists their registration
// at their own price. It goes on /private-plates straight away.
export async function POST(req: Request) {
  if (rateLimited(`sell:${clientIp(req)}`, 10))
    return Response.json({ error: "Too many tries. Please wait a minute and try again." }, { status: 429 });
  if (!isDbConfigured()) return Response.json({ error: "This isn't available right now. Please WhatsApp us." }, { status: 503 });
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Please log in or create an account to list your plate." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const reg = formatReg(clip(b.reg, 12));
  const price = parsePrice(b.price);
  const phone = clip(b.phone, 40) || user.phone || null;
  const notes = clip(b.notes, 500) || null;
  const held_on = b.held_on === "certificate" ? "certificate" : "vehicle";
  if (!isValidReg(reg)) return Response.json({ error: "Please type a real UK registration, e.g. AB12 CDE or K1 NGS." }, { status: 400 });
  if (!price) return Response.json({ error: "Please set your price, from £50." }, { status: 400 });
  if (b.owner !== true) return Response.json({ error: "Please confirm you own this registration or have the owner's permission." }, { status: 400 });
  if (await listedByOther(reg, user.id)) return Response.json({ error: `${reg} is already for sale on PlatedUp. If it's yours, please WhatsApp us.` }, { status: 409 });

  let listing;
  try {
    listing = await addListing({ reg, price, held_on, name: user.name, email: user.email, phone, notes, user_id: user.id });
  } catch (err) {
    if (err instanceof Error && err.message === "too many")
      return Response.json({ error: `You can have up to ${MAX_LISTINGS_PER_ACCOUNT} plates for sale at once.` }, { status: 400 });
    console.error("Saving plate listing failed", err);
    return Response.json({ error: "We couldn't save that. Please try again or WhatsApp us." }, { status: 500 });
  }
  revalidatePath("/private-plates");
  if (listing.isNew) {
    await notifyShop({ title: `🔖 ${reg} listed for ${money(price)}`, body: `${user.name} put ${reg} up for sale`, url: "/admin/listings", tag: `sell-${reg}` }).catch(() => {});
    await sendToShop({
      subject: `New plate for sale: ${reg} at ${money(price)}`,
      text: [
        `${user.name} listed ${reg} for ${money(price)}. It's on the website now.`,
        `Held on: ${held_on === "certificate" ? "retention certificate" : "a vehicle"}`,
        `Email: ${user.email}`,
        phone ? `Phone: ${phone}` : "",
        notes ? `\n${notes}` : "",
        "\nHide it in Admin → Sell & value if anything looks wrong.",
      ]
        .filter(Boolean)
        .join("\n"),
      replyTo: user.email,
    }).catch((err) => console.error("Sell & value email failed", err));
  }
  return Response.json({ ok: true, reg, isNew: listing.isNew });
}
