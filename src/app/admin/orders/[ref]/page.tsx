import { loadPriceChanges } from "@/lib/prices";
import { isCollection } from "@/lib/plates";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin, fmtDateTime } from "@/lib/admin";
import { AdminShell } from "@/components/AdminShell";
import { StatusBadge } from "@/components/StatusBadge";
import { AdminOrderActions } from "@/components/AdminOrderActions";
import { countryName } from "@/lib/shipping";
import { PacklinkSend } from "@/components/PacklinkSend";
import { courierTracking, isPacklinkConfigured, packlinkCost, syncTrackingFromPacklink } from "@/lib/packlink";
import { PlatePreview } from "@/components/PlatePreview";
import { docsLabels, getOrder, listDocuments } from "@/lib/orders";
import { DocsChecker } from "@/components/DocsChecker";
import { MarkDeliveredButton } from "@/components/MarkDeliveredButton";
import { HandOverButton } from "@/components/HandOverButton";
import { describe, money, unitPrice } from "@/lib/plates";
import { cardLine } from "@/lib/emails";
import { listEmailLog, listOrderEvents } from "@/lib/email-log";
import { OrderTimeline } from "@/components/OrderTimeline";
import { OrderNote } from "@/components/OrderNote";
import { ORDER_TAGS, orderNotes } from "@/lib/admin-extra";

export const metadata: Metadata = { title: "Order", robots: { index: false } };

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <h2 className="mb-3 font-display text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

export default async function AdminOrderPage(props: PageProps<"/admin/orders/[ref]">) {
  await loadPriceChanges();
  await requireAdmin();
  const { ref } = await props.params;
  const found = await getOrder(ref);
  if (!found) notFound();
  const order = await syncTrackingFromPacklink(found);
  // Once the label is bought in Packlink, its tracking number is ready to fill in when dispatching.
  const packlinkTracking =
    order.packlink_ref && !order.tracking_number && ["paid", "in_production"].includes(order.status)
      ? await Promise.race([courierTracking(order.packlink_ref), new Promise<null>((r) => setTimeout(() => r(null), 5000))])
      : null;
  // What Packlink charged for the label, if it went through Packlink. When it
  // didn't (or Packlink has no price), the page asks what you paid instead.
  const packlinkPrice =
    order.status === "dispatched" && order.packlink_ref
      ? await Promise.race([packlinkCost(order).catch(() => null), new Promise<null>((r) => setTimeout(() => r(null), 5000))])
      : null;
  const [docs, emails, events] = await Promise.all([listDocuments(order.id), listEmailLog(order.id), listOrderEvents(order.id)]);
  const waText = encodeURIComponent(`Hi ${order.customer_name.split(" ")[0]}, it's PlatedUp about your order ${order.ref}.`);
  const waPhone = order.phone.replace(/\D/g, "").replace(/^0/, "44");

  const extra = (await orderNotes([order.ref])).get(order.ref);
  return (
    <AdminShell active="orders">
      <Link href="/admin" className="text-sm font-semibold hover:text-gold">
        ← All orders
      </Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h2 className="font-display text-3xl font-bold">Order {order.ref}</h2>
        <StatusBadge status={order.status} delivered={Boolean(order.delivered_at)} />
        {order.status === "dispatched" && !order.delivered_at && <MarkDeliveredButton orderRef={order.ref} />}
        {["paid", "in_production", "dispatched"].includes(order.status) && !order.delivered_at && (
          <HandOverButton orderRef={order.ref} email={order.email} docsMissing={order.docs_status === "outstanding"} />
        )}
      </div>
      <p className="text-sm text-muted">Placed {fmtDateTime(order.created_at)}</p>

      <div className="mt-5">
        <OrderTimeline order={order} emails={emails} events={events} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5">
          {extra?.customerNote && (
            <section role="note" className="rounded-2xl border-2 border-[#b8901f] bg-[#fdf8e7] p-5">
              <h2 className="mb-2 font-display text-xl font-bold">💬 Note from the customer</h2>
              <p className="whitespace-pre-wrap text-base">{extra.customerNote}</p>
            </section>
          )}
          <Card title="Workshop note and tags">
            <OrderNote orderRef={order.ref} note={extra?.note ?? ""} tags={extra?.tags ?? []} allTags={ORDER_TAGS} />
          </Card>
          <Card title="Plates">
            <p className="mb-3 rounded-lg bg-[#fdf8e7] px-3 py-2 text-sm font-semibold">🎁 Pack a free gift with this order.</p>
            <ul className="divide-y divide-line">
              {order.items.map((i, idx) => (
                <li key={idx} className="grid gap-4 py-4 first:pt-0 sm:grid-cols-[240px_1fr_auto] sm:items-center">
                  <div className="space-y-2">
                    {i.which !== "rear" && <PlatePreview config={i} side="front" className="w-full rounded border border-line" />}
                    {i.which !== "front" && <PlatePreview config={i} side="rear" className="w-full" />}
                  </div>
                  <div>
                    <p className="whitespace-pre font-mono text-lg font-bold">
                      {i.reg}
                      {i.qty > 1 && ` × ${i.qty}`}
                    </p>
                    <p className="text-sm text-muted">{describe(i)}</p>
                    <p className="mt-2 flex flex-wrap gap-2">
                      {i.which !== "rear" && (
                        <Link href={`/admin/plate-maker?ref=${order.ref}&i=${idx}&side=front`} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-semibold hover:border-[#b8901f]">
                          🖨 Make front plate
                        </Link>
                      )}
                      {i.which !== "front" && (
                        <Link href={`/admin/plate-maker?ref=${order.ref}&i=${idx}&side=rear`} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-semibold hover:border-[#b8901f]">
                          🖨 Make rear plate
                        </Link>
                      )}
                    </p>
                  </div>
                  <p className="font-semibold">{money(unitPrice(i) * i.qty)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-3 space-y-1 border-t border-line pt-3 text-sm">
              {order.discount > 0 && (
                <div className="flex justify-between text-[#1f7a3d]">
                  <dt>Discount code {order.discount_code}</dt>
                  <dd>−{money(order.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className={isCollection(order) ? "font-bold text-[#b42318]" : "text-muted"}>{isCollection(order) ? "📍 CUSTOMER COLLECTS (no label; press Handed over when picked up)" : `Delivery: ${order.delivery_name}`}</dt>
                <dd>{order.delivery_price ? money(order.delivery_price) : "FREE"}</dd>
              </div>
              <div className="flex justify-between text-base font-bold">
                <dt>Total</dt>
                <dd>{money(order.total)}</dd>
              </div>
            </dl>
          </Card>

          <Card title="Update order">
            {["paid", "in_production", "dispatched"].includes(order.status) && !order.delivered_at && (
              <div className="mb-5 rounded-xl border border-[#cfe6d4] bg-[#f1faf3] p-4">
                <p className="font-semibold">Delivered?</p>
                <p className="mt-0.5 text-sm text-muted">
                  {order.status === "dispatched"
                    ? "If it's arrived, mark it delivered. If you handed it over yourself, use Handed over (the customer gets a short email)."
                    : "Customer collected it, or you delivered it by hand? Press Handed over. The customer gets a short email, no tracking needed."}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <HandOverButton orderRef={order.ref} email={order.email} docsMissing={order.docs_status === "outstanding"} />
                  {order.status === "dispatched" && <MarkDeliveredButton orderRef={order.ref} />}
                </div>
              </div>
            )}
            {order.delivered_at && (
              <p className="mb-5 rounded-xl bg-[#e7f6ec] p-3 text-sm font-semibold text-[#1f7a3d]">✓ Delivered {fmtDateTime(order.delivered_at)}</p>
            )}
            <AdminOrderActions
              orderRef={order.ref}
              status={order.status}
              amountPaid={order.amount_paid}
              canRefund={Boolean(order.stripe_session_id)}
              trackingNumber={order.tracking_number}
              trackingCarrier={order.tracking_carrier}
              packlinkTracking={packlinkTracking}
              postageCost={order.postage_cost}
              viaPacklink={Boolean(order.packlink_ref)}
              packlinkPrice={packlinkPrice}
            />
          </Card>
        </div>

        <div className="space-y-5">
          <Card title="Payment">
            {order.amount_paid !== null && order.amount_paid !== order.total && (
              <p className="mb-3 rounded-lg bg-red-50 p-2 text-sm font-semibold text-red-700">
                ⚠️ Stripe took {money(order.amount_paid)} but the order total is {money(order.total)}. Check this order in Stripe.
              </p>
            )}
            {order.paid_at ? (
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Paid</dt>
                  <dd className="font-bold text-[#1f7a3d]">{money(order.amount_paid ?? order.total)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">When</dt>
                  <dd>{fmtDateTime(order.paid_at)}</dd>
                </div>
                {cardLine(order) && (
                  <div className="flex justify-between">
                    <dt className="text-muted">Card</dt>
                    <dd>{cardLine(order)}</dd>
                  </div>
                )}
                {order.stripe_session_id && (
                  <p className="pt-2 text-xs text-muted">Find it in Stripe → Transactions by searching {order.ref}.</p>
                )}
              </dl>
            ) : (
              <p className="text-sm font-semibold text-[#8a4a12]">
                {order.status === "pending"
                  ? "Customer was sent to Stripe but hasn't paid yet."
                  : order.status === "expired"
                    ? "Customer left the payment page without paying."
                    : "Not paid online. Send the customer a payment link."}
              </p>
            )}
          </Card>

          {order.paid_at && order.status !== "cancelled" && order.status !== "refunded" && (
            <Card title="Shipping label (Packlink)">
              {!isPacklinkConfigured() ? (
                <p className="text-sm text-muted">Packlink isn&apos;t connected. Add PACKLINK_API_KEY in the Hostinger settings.</p>
              ) : order.packlink_ref ? (
                <p className="text-sm">
                  <span className="font-semibold text-[#1f7a3d]">✓ In Packlink</span> as {order.packlink_ref}. Open{" "}
                  <a href="https://pro.packlink.com/private/shipments/all" target="_blank" rel="noopener noreferrer" className="text-gold underline">
                    Packlink
                  </a>{" "}
                  to choose a courier and print the label.
                </p>
              ) : order.packlink_error ? (
                <p className="text-sm font-semibold text-[#b42318]">Not sent to Packlink: {order.packlink_error}</p>
              ) : (
                <p className="text-sm text-muted">Not sent to Packlink yet.</p>
              )}
              {isPacklinkConfigured() && <PacklinkSend orderRef={order.ref} sent={Boolean(order.packlink_ref)} />}
            </Card>
          )}

          <Card title="Customer">
            <p className="font-semibold">{order.customer_name}</p>
            <p className="text-sm">
              <a href={`mailto:${order.email}`} className="text-gold underline">
                {order.email}
              </a>
            </p>
            <p className="text-sm">{order.phone}</p>
            <p className="mt-2 text-sm text-muted">
              {order.address1}
              {order.address2 && `, ${order.address2}`}
              <br />
              {order.town} {order.postcode}
              {order.country !== "GB" && (
                <>
                  <br />
                  <strong>🌍 {countryName(order.country)}</strong>
                </>
              )}
            </p>
            <p className="mt-2 text-xs text-muted">{order.user_id ? "Has an account" : "Guest checkout"}</p>
            <a
              href={`https://wa.me/${waPhone}?text=${waText}`}
              className="mt-3 inline-block rounded-lg bg-[#25D366] px-4 py-2 text-sm font-semibold text-white"
            >
              WhatsApp customer
            </a>
          </Card>

          <Card title={`Documents: ${docsLabels[order.docs_status]}`}>
            <DocsChecker
              orderRef={order.ref}
              status={order.docs_status}
              docs={docs.map((d) => ({ id: d.id, kind: d.kind, filename: d.filename, mime: d.mime, uploaded: fmtDateTime(d.created_at) }))}
            />
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
