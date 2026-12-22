import type { Metadata } from "next";
import Link from "next/link";
import { AutoRefresh } from "@/components/AutoRefresh";
import { ClearBasket } from "@/components/ClearBasket";
import { PurchaseTracker } from "@/components/PurchaseTracker";
import { site, whatsappHref } from "@/lib/site";
import { isDbConfigured } from "@/lib/db";
import { getCurrentUser, isAdmin } from "@/lib/auth";
import { getCheckoutSession, isStripeConfigured } from "@/lib/stripe";
import { type Order, getOrder, markPaid } from "@/lib/orders";
import { money } from "@/lib/plates";
import { ForgetOpenOrder } from "@/components/OpenOrderNote";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };

async function loadOrder(ref: string, sessionId: string): Promise<Order | null> {
  if (!isDbConfigured() || !ref) return null;
  try {
    // Check the payment with Stripe directly, in case its webhook hasn't arrived yet.
    if (sessionId && isStripeConfigured()) {
      const session = await getCheckoutSession(sessionId);
      if (session.ref === ref) await markPaid(session);
    }
    const order = await getOrder(ref);
    if (!order) return null;
    // Only show the details to the person who placed it: they came back from
    // Stripe with its session, or they're logged in to the account, or admin.
    const own =
      (sessionId && order.stripe_session_id === sessionId) ||
      (order.user_id !== null && (await getCurrentUser())?.id === order.user_id) ||
      (await isAdmin());
    return own ? order : null;
  } catch (err) {
    console.error("Loading order failed", err);
    return null;
  }
}

// Paid in the last few hours (3 hours leaves room for the database clock
// being an hour out in summer time).
function justPaid(order: Order | null) {
  return Boolean(order?.paid_at) && Date.now() - new Date(order!.paid_at!).getTime() < 3 * 60 * 60 * 1000;
}

export default async function OrderConfirmed(props: PageProps<"/order-confirmed">) {
  const { ref, docs, session_id } = await props.searchParams;
  const orderRef = typeof ref === "string" ? ref.replace(/[^A-Z0-9-]/gi, "").slice(0, 20) : "";
  const sessionId = typeof session_id === "string" ? session_id.slice(0, 255) : "";
  const order = await loadOrder(orderRef, sessionId);
  const paid = order ? ["paid", "in_production", "dispatched"].includes(order.status) : false;
  // Tell Google and TikTok about the purchase only straight after paying, and
  // never when the shop owner views the page, so reopening the page later (on
  // another device, or from the Klarna app) can't count the same order twice.
  const freshPurchase = paid && Boolean(sessionId) && justPaid(order) && !(await isAdmin());
  const docsOutstanding = order ? order.docs_status === "outstanding" : docs === "later";

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <ClearBasket />
      {order && paid && <ForgetOpenOrder orderRef={order.ref} />}
      {order?.status === "pending" && <AutoRefresh />}
      {order && freshPurchase && (
        <PurchaseTracker
          orderRef={order.ref}
          value={order.amount_paid ?? order.total}
          items={order.items.map((i) => ({ type: i.type, style: i.style, qty: i.qty }))}
        />
      )}
      <span className="gold-bg mx-auto flex h-16 w-16 items-center justify-center rounded-full">
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
          <path d="m5 12 5 5L20 7" />
        </svg>
      </span>
      <h1 className="mt-6 font-display text-4xl font-bold uppercase sm:text-5xl">Thank you!</h1>
      <p className="mx-auto mt-3 max-w-md rounded-xl border border-[#e8d89a] bg-[#fdf8e7] px-4 py-2 text-sm">
        🎁 <strong>A FREE surprise gift</strong> is coming with your plates. A little extra from us, as a thank you.
      </p>
      {orderRef && (
        <p className="mt-3 text-lg">
          Your order number is <strong className="gold-text text-xl">{orderRef}</strong>
        </p>
      )}
      {order && (
        <p
          className={`mx-auto mt-4 inline-block rounded-full px-4 py-1.5 text-sm font-bold ${
            paid ? "bg-[#e7f6ec] text-[#1f7a3d]" : "bg-[#fff5ec] text-[#8a4a12]"
          }`}
        >
          {paid
            ? `✓ Payment received${order.amount_paid ? `: ${money(order.amount_paid)}` : ""}`
            : order.status === "pending"
              ? "Confirming your payment… you'll get an email as soon as it's through"
              : "Order received: we'll send you a payment link"}
        </p>
      )}
      <p className="mt-4 text-muted">
        {paid
          ? `We've emailed your receipt to ${order!.email}. `
          : "We'll be in touch by email. "}
        Orders placed before {site.dispatchCutoff} on a working day are made and dispatched the same day.
      </p>
      <p className="mt-2 text-sm text-muted">
        You can check your order any time on our{" "}
        <Link href={`/track${orderRef ? `?ref=${orderRef}` : ""}`} className="font-semibold underline">
          Track My Order
        </Link>{" "}
        page. Can&apos;t see our email? Check your junk or spam folder, and mark it &ldquo;Not junk&rdquo; so our dispatch update
        reaches your inbox.
      </p>
      {docsOutstanding && (
        <div className="mt-8 rounded-3xl border-2 border-[#d92d20] bg-[#fdecec] p-6 text-left">
          <p className="font-display text-2xl font-bold text-[#b42318]">📄 Last step: upload your documents</p>
          <p className="mt-2 text-[#7a271a]">
            By law we must see proof you own the registration (V5C) and photo ID before we can make road-legal plates.{" "}
            <strong>Until we receive them, your order can&apos;t go ahead and will be delayed.</strong>
          </p>
          <Link href={`/upload-documents?ref=${orderRef}`} className="btn mt-5 bg-[#d92d20] text-white hover:bg-[#b42318]">
            Upload my documents now
          </Link>
        </div>
      )}
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/account" className="btn btn-white">
          View my orders
        </Link>
        <a href={whatsappHref} className="btn btn-white">
          Questions? WhatsApp us
        </a>
      </div>
    </div>
  );
}
