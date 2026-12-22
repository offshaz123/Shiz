"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { OrderStatus } from "@/lib/orders";
import { type CarrierId, carriers } from "@/lib/tracking";

const actions: { status: OrderStatus; label: string }[] = [
  { status: "in_production", label: "Mark in production" },
  { status: "dispatched", label: "Mark dispatched" },
  { status: "paid", label: "Mark paid" },
  { status: "cancelled", label: "Cancel order" },
];

// Orders paid by card on the website, which Stripe can refund.
const REFUNDABLE: OrderStatus[] = ["paid", "in_production", "dispatched"];

export function AdminOrderActions({
  orderRef,
  status,
  amountPaid,
  canRefund,
  trackingNumber,
  trackingCarrier,
  packlinkTracking = null,
  postageCost = null,
  viaPacklink = false,
  packlinkPrice = null,
}: {
  orderRef: string;
  status: OrderStatus;
  // In pence.
  amountPaid: number | null;
  // True when the order went through Stripe checkout.
  canRefund: boolean;
  trackingNumber: string | null;
  trackingCarrier: string | null;
  // The courier tracking number Packlink has for this order, once its label is bought.
  packlinkTracking?: { number: string; carrier: string | null } | null;
  // What you typed in as paid for postage (pence), for orders not posted through Packlink.
  postageCost?: number | null;
  // Packlink's own label price counts automatically, so the box is only a fallback there.
  viaPacklink?: boolean;
  // What Packlink charged for this order's label (pence), when it knows.
  packlinkPrice?: number | null;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [refunding, setRefunding] = useState(false);
  const [password, setPassword] = useState("");
  // The "dispatched" panel, with the parcel's tracking number.
  const [dispatching, setDispatching] = useState(false);
  // Filled in from Packlink when there's no tracking number yet.
  const fromPacklink = !trackingNumber && packlinkTracking ? packlinkTracking : null;
  const [tracking, setTracking] = useState(trackingNumber ?? fromPacklink?.number ?? "");
  const startCarrier = trackingNumber ? trackingCarrier : (fromPacklink?.carrier ?? trackingCarrier);
  const [carrier, setCarrier] = useState<CarrierId>(
    startCarrier && startCarrier in carriers ? (startCarrier as CarrierId) : "royalmail",
  );
  const [postage, setPostage] = useState(postageCost !== null ? (postageCost / 100).toFixed(2) : "");
  // Postage is "known" when you typed it in, or Packlink has the label's price.
  const [changePostage, setChangePostage] = useState(false);
  const cleanMoney = (v: string) => v.replace(/[^0-9.]/g, "").slice(0, 7);
  const refundable = canRefund && REFUNDABLE.includes(status);
  const amount = amountPaid !== null ? `£${(amountPaid / 100).toFixed(2)}` : "the payment";

  async function post(body: object, key: string, confirmText?: string) {
    if (confirmText && !window.confirm(confirmText)) return false;
    setBusy(key);
    setMsg(null);
    const res = await fetch(`/api/admin/orders/${orderRef}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => ({}));
    setBusy("");
    setMsg({ text: res.ok ? (json.message ?? "Done") : (json.error ?? "Something went wrong"), ok: res.ok });
    router.refresh();
    return res.ok;
  }

  // A refunded order is finished: only its email can be sent again.
  const statusButtons = status === "refunded" ? [] : actions.filter((a) => a.status !== status);

  return (
    <div className="space-y-3">
      {refundable && !refunding && (
        <button
          type="button"
          disabled={!!busy}
          onClick={() => {
            setRefunding(true);
            setMsg(null);
          }}
          className="w-full rounded-lg bg-[#b42318] px-4 py-3 text-sm font-bold text-white hover:bg-[#912018] disabled:opacity-50 sm:w-auto"
        >
          Cancel &amp; refund {amount}
        </button>
      )}

      {refunding && (
        <form
          className="rounded-xl border-2 border-[#d92d20] bg-[#fdecec] p-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const ok = await post({ action: "refund", password }, "refund");
            setPassword("");
            if (ok) setRefunding(false);
          }}
        >
          <p className="font-bold text-[#b42318]">Refund {amount} and cancel this order?</p>
          <p className="mt-1 text-sm text-[#7a271a]">
            The money goes straight back to the customer&apos;s card through Stripe, and they&apos;ll get a cancellation email. This
            can&apos;t be undone.
          </p>
          <label htmlFor="refund-password" className="mt-3 block text-sm font-semibold text-[#7a271a]">
            Enter your admin password to confirm
          </label>
          <input
            id="refund-password"
            type="password"
            className="field mt-1"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            autoFocus
          />
          <label className="mt-3 block text-sm font-semibold" htmlFor="postage-paid">
            Postage you paid{viaPacklink ? " (only if not through Packlink)" : ""}
          </label>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-lg font-bold">£</span>
            <input
              id="postage-paid"
              className="field w-36"
              inputMode="decimal"
              value={postage}
              onChange={(e) => setPostage(cleanMoney(e.target.value))}
              placeholder="e.g. 12.50"
            />
          </div>
          <p className="mt-1 text-xs text-muted">
            For labels you bought yourself (e.g. Evri, Royal Mail, abroad). It&apos;s taken off this order&apos;s profit in Money. Not shown to the customer.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={!!busy || !password}
              className="rounded-lg bg-[#b42318] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
            >
              {busy === "refund" ? "Refunding…" : `Refund ${amount} now`}
            </button>
            <button
              type="button"
              onClick={() => {
                setRefunding(false);
                setPassword("");
              }}
              className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold"
            >
              Don&apos;t refund
            </button>
          </div>
        </form>
      )}

      {dispatching && (
        <form
          className="rounded-xl border-2 border-[#9fd3ae] bg-[#f1faf3] p-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const ok =
              status === "dispatched"
                ? await post({ action: "tracking", tracking, carrier, postage, email: true }, "tracking")
                : await post({ status: "dispatched", tracking, carrier, postage }, "dispatched");
            if (ok) setDispatching(false);
          }}
        >
          <p className="font-bold">{status === "dispatched" ? "Update tracking number" : "Mark as dispatched"}</p>
          <p className="mt-1 text-sm text-muted">
            The customer gets the &ldquo;on its way&rdquo; email{tracking.trim() ? " with a Track my parcel button" : ""}. The tracking
            number is optional.
          </p>
          {fromPacklink && tracking === fromPacklink.number && (
            <p className="mt-2 text-sm font-semibold text-[#1f7a3d]">✓ Tracking number filled in from Packlink. Check it and press dispatch.</p>
          )}
          <div className="mt-3 grid gap-2 sm:grid-cols-[160px_1fr]">
            <select className="field" value={carrier} onChange={(e) => setCarrier(e.target.value as CarrierId)} aria-label="Courier">
              {Object.entries(carriers).map(([id, c]) => (
                <option key={id} value={id}>
                  {c.name}
                </option>
              ))}
            </select>
            <input
              className="field uppercase"
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              placeholder="Tracking number, e.g. AB123456789GB"
              aria-label="Tracking number"
              maxLength={40}
              autoFocus
            />
          </div>
          <label className="mt-3 block text-sm font-semibold" htmlFor="postage-paid">
            Postage you paid{viaPacklink ? " (only if not through Packlink)" : ""}
          </label>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-lg font-bold">£</span>
            <input
              id="postage-paid"
              className="field w-36"
              inputMode="decimal"
              value={postage}
              onChange={(e) => setPostage(cleanMoney(e.target.value))}
              placeholder="e.g. 12.50"
            />
          </div>
          <p className="mt-1 text-xs text-muted">
            For labels you bought yourself (e.g. Evri, Royal Mail, abroad). It&apos;s taken off this order&apos;s profit in Money. Not shown to the customer.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={!!busy}
              className="rounded-lg bg-[#1f7a3d] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
            >
              {busy ? "Saving…" : status === "dispatched" ? "Save & email customer" : "Dispatch & email customer"}
            </button>
            <button
              type="button"
              onClick={() => setDispatching(false)}
              className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {status === "dispatched" && trackingNumber && !dispatching && (
        <p className="text-sm">
          Tracking:{" "}
          <strong>{carriers[(trackingCarrier as CarrierId) in carriers ? (trackingCarrier as CarrierId) : "royalmail"].name}</strong>{" "}
          <span className="font-mono">{trackingNumber}</span>
        </p>
      )}
      {/* Already dispatched: Packlink's label price counts by itself. Otherwise
          (own label, or Packlink has no price) ask what was paid, no email. */}
      {status === "dispatched" && !dispatching && postageCost === null && packlinkPrice !== null && !changePostage && (
        <p className="flex flex-wrap items-center gap-2 rounded-xl border border-[#cfe6d4] bg-[#f1faf3] px-3 py-2 text-sm text-[#1f5f33]">
          ✓ Postage from Packlink: <strong>£{(packlinkPrice / 100).toFixed(2)}</strong> · counts in Money
          <button type="button" className="font-semibold underline" onClick={() => setChangePostage(true)}>
            Paid a different amount?
          </button>
        </p>
      )}
      {status === "dispatched" && !dispatching && (postageCost !== null || packlinkPrice === null || changePostage) && (
        <form
          className={`rounded-xl border-2 px-3 py-3 ${postageCost === null ? "border-[#f1b56a] bg-[#fff5ec]" : "border-line bg-surface"}`}
          onSubmit={async (e) => {
            e.preventDefault();
            if (await post({ action: "postage", postage }, "postage")) setChangePostage(false);
          }}
        >
          <label htmlFor="postage-only" className="block text-sm font-bold">
            {postageCost === null ? "💷 How much did you pay for postage?" : "Postage you paid"}
          </label>
          {postageCost === null && (
            <p className="mt-0.5 text-xs text-[#8a4a12]">
              {viaPacklink ? "Packlink hasn't given a price for this one." : "This order didn't go through Packlink."} Add it so the profit in Money is right.
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-lg font-bold">£</span>
            <input
              id="postage-only"
              className="field h-10 w-28"
              inputMode="decimal"
              value={postage}
              onChange={(e) => setPostage(cleanMoney(e.target.value))}
              placeholder="e.g. 12.50"
            />
            <button type="submit" disabled={!!busy || !postage} className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
              {busy === "postage" ? "Saving…" : "Save"}
            </button>
            {postageCost !== null && <span className="text-xs text-muted">Saved: £{(postageCost / 100).toFixed(2)} · counts in Money</span>}
          </div>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        {statusButtons.map((a) => (
          <button
            key={a.status}
            type="button"
            disabled={!!busy}
            onClick={() =>
              a.status === "dispatched"
                ? (setDispatching(true), setMsg(null))
                : post(
                    { status: a.status },
                    a.status,
                    a.status === "cancelled"
                      ? refundable
                        ? 'Cancel WITHOUT refunding? The customer keeps being charged. To give their money back, use "Cancel & refund" instead.'
                        : "Cancel this order? The customer will get a cancellation email asking them to contact you."
                      : undefined,
                  )
            }
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold disabled:opacity-50 ${
              a.status === "cancelled" ? "border border-[#f1b4a5] bg-white text-[#b42318]" : "bg-ink text-white"
            }`}
          >
            {busy === a.status ? "Saving…" : a.status === "cancelled" && refundable ? "Cancel without refund" : a.label}
          </button>
        ))}
        {(status === "pending" || status === "unpaid" || status === "expired") && (
          <button
            type="button"
            disabled={!!busy}
            onClick={() => post({ action: "check-payment" }, "check-payment")}
            className="gold-bg rounded-lg px-4 py-2.5 text-sm font-semibold disabled:opacity-50"
          >
            {busy === "check-payment" ? "Checking…" : "Check payment with Stripe"}
          </button>
        )}
        <button
          type="button"
          disabled={!!busy}
          onClick={() => post({ action: "resend" }, "resend", "Send the order emails again (to you and the customer)?")}
          className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold disabled:opacity-50"
        >
          {busy === "resend" ? "Sending…" : "Resend emails"}
        </button>
        {status === "dispatched" && !dispatching && (
          <button
            type="button"
            disabled={!!busy}
            onClick={() => {
              setDispatching(true);
              setMsg(null);
            }}
            className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold disabled:opacity-50"
          >
            {trackingNumber ? "Change tracking number" : "Add tracking number"}
          </button>
        )}
        {(status === "dispatched" || status === "cancelled" || status === "refunded") && (
          <button
            type="button"
            disabled={!!busy}
            onClick={() =>
              post(
                { action: "resend-status" },
                "resend-status",
                `Send the ${status === "dispatched" ? "dispatch" : "cancellation"} email to the customer again?`,
              )
            }
            className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold disabled:opacity-50"
          >
            {busy === "resend-status" ? "Sending…" : status === "dispatched" ? "Resend dispatch email" : "Resend cancellation email"}
          </button>
        )}
      </div>
      {msg && (
        <p role="status" className={`text-sm font-semibold ${msg.ok ? "" : "text-[#b42318]"}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}
