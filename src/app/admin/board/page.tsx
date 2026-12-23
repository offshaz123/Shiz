import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { orderNotes } from "@/lib/admin-extra";
import { type Order, listOrders } from "@/lib/orders";
import { isCollection, money } from "@/lib/plates";

export const metadata: Metadata = { title: "Order board", robots: { index: false } };
export const dynamic = "force-dynamic";

// Working days (Mon–Fri) since a date: an order is late after two.
function workingDaysSince(d: Date) {
  let n = 0;
  const day = new Date(d);
  const now = new Date();
  while (day < now) {
    day.setDate(day.getDate() + 1);
    if (day < now && day.getDay() !== 0 && day.getDay() !== 6) n++;
  }
  return n;
}

const sentThisWeek = (o: Order) => Date.now() - new Date(o.paid_at ?? o.created_at).getTime() < 7 * 24 * 3600 * 1000;

export default async function BoardPage() {
  await requireAdmin();
  const all = await listOrders({ status: "active", limit: 400 });
  const open = all.filter((o) => o.status === "paid" || o.status === "in_production");
  const columns: { title: string; hint: string; orders: Order[] }[] = [
    { title: "Documents needed", hint: "Paid. Waiting for the customer's documents.", orders: open.filter((o) => o.docs_status === "outstanding") },
    { title: "Documents to check", hint: "Documents are in. Check and approve them.", orders: open.filter((o) => o.docs_status === "received") },
    { title: "Ready to make", hint: "Paid and approved (or show plates).", orders: open.filter((o) => o.status === "paid" && (o.docs_status === "approved" || o.docs_status === "not_needed")) },
    { title: "Being made", hint: "In production.", orders: open.filter((o) => o.status === "in_production" && (o.docs_status === "approved" || o.docs_status === "not_needed")) },
    { title: "Sent (last 7 days)", hint: "Dispatched or handed over.", orders: all.filter((o) => o.status === "dispatched" && sentThisWeek(o)).slice(0, 30) },
  ];
  const notes = await orderNotes(columns.flatMap((c) => c.orders.map((o) => o.ref)));
  const late = open.filter((o) => workingDaysSince(new Date(o.paid_at ?? o.created_at)) >= 2);

  return (
    <AdminShell active="board">
      <h2 className="font-display text-2xl font-bold">Order board</h2>
      <p className="text-sm text-muted">Every open order, by what it needs next. Tap an order to open it.</p>
      {late.length > 0 && (
        <p role="alert" className="mt-4 rounded-xl border-2 border-[#b42318] bg-[#fdecec] p-3 text-sm font-semibold text-[#7a1a12]">
          ⚠ {late.length} order{late.length === 1 ? " is" : "s are"} late (paid 2 or more working days ago and not sent): {late.map((o) => o.ref).join(", ")}
        </p>
      )}
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {columns.map((col) => (
          <section key={col.title} className="rounded-2xl border border-line bg-white p-3">
            <h3 className="font-display text-lg font-bold">
              {col.title} <span className="text-muted">({col.orders.length})</span>
            </h3>
            <p className="mb-3 text-xs text-muted">{col.hint}</p>
            {col.orders.length === 0 && <p className="rounded-lg bg-surface p-3 text-sm text-muted">Nothing here.</p>}
            <ul className="space-y-2">
              {col.orders.map((o) => {
                const isLate = o.status !== "dispatched" && workingDaysSince(new Date(o.paid_at ?? o.created_at)) >= 2;
                const extra = notes.get(o.ref);
                return (
                  <li key={o.ref}>
                    <Link href={`/admin/orders/${o.ref}`} className={`block rounded-xl border p-3 text-sm hover:border-[#b8901f] ${isLate ? "border-[#b42318] bg-[#fff6f5]" : "border-line bg-surface"}`}>
                      <span className="flex items-center justify-between gap-2">
                        <strong>{o.items.map((i) => i.reg).join(", ")}</strong>
                        <span className="shrink-0 tabular-nums">{money(o.amount_paid ?? o.total)}</span>
                      </span>
                      <span className="block text-xs text-muted">
                        {o.customer_name} · {o.ref}
                      </span>
                      <span className="block text-xs text-muted">Paid {fmtDateTime(o.paid_at ?? o.created_at)}</span>
                      <span className="mt-1 flex flex-wrap gap-1">
                        {isLate && <span className="rounded-full bg-[#b42318] px-2 py-0.5 text-[11px] font-bold text-white">⚠ Late</span>}
                        {isCollection(o) && <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold text-white">📍 Collects</span>}
                        {/next day/i.test(o.delivery_name) && <span className="rounded-full bg-[#8a4a12] px-2 py-0.5 text-[11px] font-bold text-white">⚡ Next day</span>}
                        {extra?.tags.map((t) => (
                          <span key={t} className="rounded-full bg-gold-soft px-2 py-0.5 text-[11px] font-bold">{t}</span>
                        ))}
                      </span>
                      {extra?.customerNote && <span className="mt-1 block truncate text-xs font-semibold">💬 {extra.customerNote}</span>}
                      {extra?.note && <span className="mt-1 block truncate text-xs italic">📝 {extra.note}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </AdminShell>
  );
}
