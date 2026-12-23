import { loadPriceChanges } from "@/lib/prices";
import type { Attachment } from "nodemailer/lib/mailer";
import { bonusShowPlate, comebackDeliveryPrice, describe, delivery, deliveryPrice, money, sanitiseItem, unitPrice, qualifiesForFreePlate } from "@/lib/plates";
import { claimComeback } from "@/lib/checkout-leads";
import { REMOTE_SURCHARGE, countryName, flatInternational, internationalPrice, isCountry, isRemoteUk, isUkPostcode } from "@/lib/shipping";
import { packlinkQuote } from "@/lib/packlink";
import { field, orderRef, readUploads, sendToShop } from "@/lib/mail";
import { isLiveSaleOn, site } from "@/lib/site";
import { execute, isDbConfigured } from "@/lib/db";
import { getCurrentUser, isValidPhone } from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/places";
import { checkDiscount } from "@/lib/discounts";
import { adTrackingFrom, saveAdTracking } from "@/lib/ad-tracking";
import { isSource } from "@/lib/sources";
import { createCheckoutSession, isStripeConfigured, requestBaseUrl } from "@/lib/stripe";
import { createOrder, getOrder, newResumeLink, saveDocuments, sendOrderEmails, setStatus, setStripeSession } from "@/lib/orders";

export async function POST(req: Request) {
  await loadPriceChanges();
  if (rateLimited(`order:${clientIp(req)}`, 10)) return Response.json({ error: "Too many attempts. Please wait a minute and try again." }, { status: 429 });
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: "Your order could not be read. Please try again." }, { status: 400 });
  }

  const customer = {
    name: field(form, "name"),
    email: field(form, "email").toLowerCase(),
    phone: field(form, "phone", 40),
    address1: field(form, "address1"),
    address2: field(form, "address2"),
    town: field(form, "town", 80),
    postcode: field(form, "postcode", 12).toUpperCase(),
    country: isCountry(field(form, "country", 2)) ? field(form, "country", 2) : "GB",
  };
  const abroad = customer.country !== "GB";
  if (!customer.name || !/^\S+@\S+\.\S+$/.test(customer.email) || !customer.phone)
    return Response.json({ error: "Please fill in your name, email and phone number." }, { status: 400 });
  // Abroad: an international number with its country code (e.g. +32 470 12 34 56).
  if (abroad ? !/^(\+|00)[1-9][0-9]{6,14}$/.test(customer.phone.replace(/[\s()-]/g, "")) : !isValidPhone(customer.phone))
    return Response.json(
      { error: abroad ? "Please enter your phone number with its country code, e.g. +32 470 12 34 56." : "Please enter a valid UK phone number, e.g. 07123 456789." },
      { status: 400 },
    );
  if (!customer.address1 || !customer.town || !customer.postcode)
    return Response.json({ error: "Please fill in your delivery address." }, { status: 400 });
  if (!abroad && !isUkPostcode(customer.postcode))
    return Response.json({ error: "Please check your postcode: it doesn't look like a UK postcode (e.g. IG11 9XY)." }, { status: 400 });
  if (!form.get("entitled"))
    return Response.json({ error: "Please tick the box to confirm your order." }, { status: 400 });

  let rawItems: unknown;
  try {
    rawItems = JSON.parse(field(form, "items", 20000));
  } catch {
    rawItems = null;
  }
  const items = Array.isArray(rawItems) ? rawItems.slice(0, 20).map(sanitiseItem) : [];
  if (items.length === 0 || items.some((i) => i === null))
    return Response.json({ error: "Something in your basket isn't valid. Please check your plates." }, { status: 400 });
  const plates = items.filter((i) => i !== null);
  // Free sale plate: only while the sale is on, one per order, and only with a 3D gel (or above) pair.
  const hasPair = plates.some(qualifiesForFreePlate);
  const freePlates = plates.filter((i) => i.freePlate).length;
  if (freePlates && (!isLiveSaleOn() || freePlates > 1 || !hasPair))
    return Response.json({ error: "The free show plate comes with a 3D gel or 4D pair (one per order). Please remove the free plate or upgrade your pair." }, { status: 400 });

  const option = delivery.find((d) => d.id === field(form, "delivery")) ?? delivery[0];
  let deliveryName: string = option.name;
  // Show plates don't need documents; anything road legal does.
  const needsDocs = plates.some((i) => i.type !== "show");
  const docsLater = !needsDocs || Boolean(form.get("docsLater"));
  const uploads = await readUploads(form, [
    { name: "entitlement", label: "proof of entitlement", required: !docsLater },
    { name: "identity", label: "ID", required: !docsLater },
  ]);
  if ("error" in uploads) return Response.json({ error: uploads.error }, { status: 400 });
  const hasDocs = uploads.attachments.length >= 2;

  const subtotal = plates.reduce((n, i) => n + unitPrice(i) * i.qty, 0);
  // A discount code takes money off the plates (checked again here, never
  // trusted from the browser).
  const user = await getCurrentUser();
  const codeInput = field(form, "discount", 40);
  let discount = 0;
  let discountCode: string | null = null;
  if (codeInput && isDbConfigured()) {
    let check: Awaited<ReturnType<typeof checkDiscount>>;
    try {
      check = await checkDiscount(codeInput, { email: customer.email, userId: user?.id ?? null }, subtotal);
    } catch (err) {
      console.error("Checking discount failed", err);
      return Response.json({ error: `We couldn't check your discount code. Please try again or message us on WhatsApp.` }, { status: 500 });
    }
    if (!check.ok) return Response.json({ error: `Discount code: ${check.error}` }, { status: 400 });
    discount = check.discount;
    discountCode = check.code;
  }

  // Free delivery is judged on what the plates cost after any discount.
  const afterDiscount = subtotal - discount;
  let shipping = deliveryPrice(option.id, afterDiscount);
  // Abroad: Packlink's price for the address plus our markup, worked out
  // here (never taken from the browser). Remote UK areas pay a little extra.
  if (abroad) {
    const flat = flatInternational(customer.country);
    let quote: number | null = null;
    try {
      if (!flat) quote = await packlinkQuote(customer.country, customer.postcode, plates);
    } catch (err) {
      console.error(`Packlink quote for ${customer.country} failed`, err);
    }
    if (!flat && quote === null)
      return Response.json({ error: "We couldn't get a delivery price to that address. Please check the postcode, or message us on WhatsApp and we'll help." }, { status: 400 });
    shipping = flat ?? internationalPrice(quote!);
    deliveryName = `International Tracked (${countryName(customer.country)})`;
  } else if (option.id !== "collect" && isRemoteUk(customer.postcode)) {
    shipping += REMOTE_SURCHARGE;
    deliveryName = `${option.name} + remote area`;
  }
  // The reminder email's offer: checked and used up here, on the server, for
  // the email it was sent to only. Free tracked delivery + a free show plate.
  const comebackToken = field(form, "comeback", 40);
  if (comebackToken && isDbConfigured()) {
    let ok = false;
    try {
      ok = await claimComeback(comebackToken, customer.email);
    } catch (err) {
      console.error("Checking the comeback offer failed", err);
    }
    if (!ok)
      return Response.json(
        { error: "Your welcome back offer has ended, was already used, or is for a different email. Press Pay again to order at the normal price.", comeback: "ended" },
        { status: 400 },
      );
    if (!abroad) shipping = comebackDeliveryPrice(option.id, afterDiscount) + (option.id !== "collect" && isRemoteUk(customer.postcode) ? REMOTE_SURCHARGE : 0);
    const gift = bonusShowPlate(plates);
    if (gift) plates.push(gift);
  }
  const total = subtotal + shipping;
  // Free plates stay on the order but aren't sent to Stripe as £0 lines.
  const lines = plates.filter((i) => unitPrice(i) > 0).map((i) => ({ name: `${i.reg}: ${describe(i)}`, amount: unitPrice(i), qty: i.qty }));
  if (shipping) lines.push({ name: deliveryName, amount: shipping, qty: 1 });
  const baseUrl = requestBaseUrl(req);

  if (!isDbConfigured()) return legacyOrder({ customer, plates, option, total, needsDocs, hasDocs, uploads: uploads.attachments, lines, baseUrl });

  // Save the order first. Nothing is emailed until Stripe confirms payment
  // (see /api/stripe/webhook and the thank-you page).
  const paying = isStripeConfigured();
  let ref = orderRef();
  let orderId: number;
  try {
    for (let tries = 0; await getOrder(ref); tries++) {
      if (tries > 5) throw new Error("Could not create an order number");
      ref = orderRef();
    }
    orderId = await createOrder({
      ref,
      user_id: user?.id ?? null,
      status: paying ? "pending" : "unpaid",
      customer_name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address1: customer.address1,
      address2: customer.address2,
      town: customer.town,
      postcode: customer.postcode,
      country: customer.country,
      items: plates,
      delivery_name: deliveryName,
      delivery_price: shipping,
      subtotal,
      discount_code: discountCode,
      discount,
      total: total - discount,
      docs_status: !needsDocs ? "not_needed" : hasDocs ? "received" : "outstanding",
    });
    // Where they came from: remembered over several visits if they accepted
    // cookies, otherwise from this visit (sent by the checkout page).
    const tracked = adTrackingFrom(req, clientIp(req));
    const src = field(form, "src", 20);
    await saveAdTracking(ref, tracked, isSource(src) ? src : null);
    if (uploads.attachments.length) await saveDocuments(orderId, uploads.attachments, ["entitlement", "identity"]);
    // "Notes for us" from the checkout: never stops the order if it can't be saved.
    const note = field(form, "note", 600);
    if (note) await execute("UPDATE orders SET customer_note = ? WHERE id = ?", [note, orderId]).catch((err) => console.error("Saving the customer's note failed", err));
  } catch (err) {
    console.error("Saving order failed", err);
    return Response.json(
      { error: `We couldn't place your order. Please message us on WhatsApp or email ${site.email}.` },
      { status: 500 },
    );
  }

  if (paying) {
    try {
      // Their way back to this order for the next few days (Stripe's back
      // arrow, and the "finish paying" note the site shows them).
      const resumeUrl = await newResumeLink(ref, baseUrl);
      const session = await createCheckoutSession({
        ref,
        email: customer.email,
        lines,
        baseUrl,
        cancelUrl: resumeUrl,
        ...(discountCode && { discount: { amount: discount, code: discountCode } }),
      });
      await setStripeSession(ref, session.id);
      return Response.json({ ref, paymentUrl: session.url, resumeUrl });
    } catch (err) {
      console.error("Stripe session failed", err);
      // Don't lose the order: keep it as unpaid and let the shop send a payment link.
      await setStatus(ref, "unpaid");
    }
  }

  const order = await getOrder(ref);
  if (order) await sendOrderEmails(order);
  return Response.json({ ref, paymentUrl: null });
}

// Before a database is set up: email the order straight to the shop, then
// send the customer to Stripe.
async function legacyOrder(o: {
  customer: { name: string; email: string; phone: string; address1: string; address2: string; town: string; postcode: string };
  plates: NonNullable<ReturnType<typeof sanitiseItem>>[];
  option: (typeof delivery)[number];
  total: number;
  needsDocs: boolean;
  hasDocs: boolean;
  uploads: Attachment[];
  lines: { name: string; amount: number; qty: number }[];
  baseUrl: string;
}) {
  const ref = orderRef();
  const c = o.customer;
  const text = [
    `New order ${ref}`,
    isStripeConfigured() ? "Payment: sent to Stripe checkout. Check Stripe shows it as paid before making." : "Payment: NOT taken online. Send the customer a payment link.",
    !o.needsDocs
      ? "Documents: not needed (show plates only)."
      : o.hasDocs
        ? "Documents: attached. Check them before making."
        : "DOCUMENTS OUTSTANDING: do not make road-legal plates until the customer uploads them.",
    "",
    ...o.plates.map((i) => `- "${i.reg}" × ${i.qty}: ${describe(i)} (${money(unitPrice(i) * i.qty)})`),
    `Delivery: ${o.option.name}`,
    `TOTAL: ${money(o.total)}`,
    "",
    c.name, c.email, c.phone, c.address1, c.address2, `${c.town} ${c.postcode}`,
  ].join("\n");
  try {
    await sendToShop({ subject: `New order ${ref} (${money(o.total)})`, text, replyTo: c.email, attachments: o.uploads });
  } catch (err) {
    console.error("Order email failed", err);
    return Response.json({ error: `We couldn't place your order. Please message us on WhatsApp or email ${site.email}.` }, { status: 500 });
  }
  if (!isStripeConfigured()) return Response.json({ ref, paymentUrl: null });
  try {
    const session = await createCheckoutSession({ ref, email: c.email, lines: o.lines, baseUrl: o.baseUrl });
    return Response.json({ ref, paymentUrl: session.url });
  } catch (err) {
    console.error("Stripe session failed", err);
    return Response.json({ ref, paymentUrl: null });
  }
}
