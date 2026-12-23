import { field, readUploads, sendToShop } from "@/lib/mail";
import { isDbConfigured } from "@/lib/db";
import { getOrder, markDocsReceived, saveDocuments } from "@/lib/orders";
import { clientIp, rateLimited } from "@/lib/places";

export async function POST(req: Request) {
  if (rateLimited(`docs:${clientIp(req)}`, 10)) return Response.json({ error: "Too many attempts. Please wait a minute and try again." }, { status: 429 });
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: "Your upload could not be read. Please try again." }, { status: 400 });
  }
  // "pu-9klzy", "#PU9KLZY" or "PU 9KLZY" all mean the same order.
  const ref = field(form, "ref", 30).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
  const email = field(form, "email");
  if (!ref || !/^\S+@\S+\.\S+$/.test(email))
    return Response.json({ error: "Please enter your order number and email." }, { status: 400 });

  const uploads = await readUploads(form, [
    { name: "entitlement", label: "proof of entitlement", required: true },
    { name: "identity", label: "ID", required: true },
  ]);
  if ("error" in uploads) return Response.json({ error: uploads.error }, { status: 400 });

  // Attach them to the order in the admin portal when the order number and email match.
  // Every upload is kept. The order number decides which order it goes on; a
  // different email is noted for the shop to check. An upload that matches no
  // order is still saved (Admin → Documents → "No order matched").
  let matched = false;
  let saved = false;
  let emailDiffers = false;
  if (isDbConfigured()) {
    try {
      const order = await getOrder(ref);
      emailDiffers = !!order && order.email.toLowerCase() !== email.toLowerCase();
      await saveDocuments(order?.id ?? 0, uploads.attachments, ["entitlement", "identity"], { ref, email });
      saved = true;
      if (order) {
        await markDocsReceived(order.id);
        matched = true;
      }
    } catch (err) {
      console.error("Saving documents failed", err);
    }
  }

  try {
    await sendToShop({
      subject: `Documents for order ${ref}`,
      text: `Documents uploaded for order ${ref}\nCustomer email: ${email}\n${matched ? `Saved to the order in the admin portal.${emailDiffers ? " NOTE: the email typed is different from the email on the order. Check it is the same customer." : ""}` : saved ? "WARNING: no order has this order number. The files are saved in Admin → Documents under 'No order matched': attach them to the right order there." : "WARNING: the files could NOT be saved in the admin portal. They are attached to this email: keep it."}\n\nCheck them before making the plates.`,
      replyTo: email,
      attachments: uploads.attachments,
    });
  } catch (err) {
    console.error("Documents email failed", err);
    return Response.json({ error: "Upload failed. Please try again or email them to us." }, { status: 500 });
  }
  return Response.json({ ok: true });
}
