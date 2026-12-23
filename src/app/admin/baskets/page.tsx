import type { Metadata } from "next";
import { AdminShell } from "@/components/AdminShell";
import { PlatePreview } from "@/components/PlatePreview";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { type LeftBasket, listLeftBaskets } from "@/lib/admin-extra";
import { describe, money } from "@/lib/plates";

export const metadata: Metadata = { title: "Left baskets", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function BasketsPage() {
  await requireAdmin();
  let baskets: LeftBasket[] = [];
  let failed = false;
  try {
    baskets = await listLeftBaskets();
  } catch (err) {
    console.error("Listing left baskets failed", err);
    failed = true;
  }
  const lost = baskets.filter((b) => !b.ordered);
  const won = baskets.filter((b) => b.ordered && b.reminders > 0);
  const stats: [string, string][] = [
    ["Left at checkout", String(baskets.length)],
    ["Still not ordered", `${lost.length} · ${money(lost.reduce((n, b) => n + b.value, 0))}`],
    ["Came back after a reminder", `${won.length} · ${money(won.reduce((n, b) => n + b.value, 0))}`],
  ];
  return (
    <AdminShell active="baskets">
      <h2 className="font-display text-2xl font-bold">Left baskets</h2>
      <p className="text-sm text-muted">
        People who typed their email at checkout and left, in the last 30 days. They get up to three reminder emails (1 hour, 1 day, 3 days) unless they order or press stop.
      </p>
      {failed && <p role="alert" className="mt-4 rounded-xl border-2 border-[#b42318] bg-[#fdecec] p-3 text-sm font-semibold text-[#7a1a12]">⚠ The list couldn&apos;t be loaded. Please refresh.</p>}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-line bg-white p-4">
            <p className="text-sm text-muted">{label}</p>
            <p className="font-display text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <ul className="mt-5 space-y-3">
        {baskets.length === 0 && !failed && <li className="rounded-2xl border border-line bg-white p-4 text-sm text-muted">No left baskets in the last 30 days.</li>}
        {baskets.map((b) => (
          <li key={b.id} className="grid gap-3 rounded-2xl border border-line bg-white p-4 sm:grid-cols-[180px_1fr_auto] sm:items-center">
            <div className="rounded-lg bg-surface-2 p-2">{b.items[0] && <PlatePreview config={b.items[0]} side="rear" className="w-full" />}</div>
            <div className="min-w-0 text-sm">
              <p className="font-semibold">
                {b.name || "No name"} · <a className="underline" href={`mailto:${b.email}`}>{b.email}</a>
                {b.phone ? ` · ${b.phone}` : ""}
              </p>
              {b.items.map((i, n) => (
                <p key={n} className="text-muted">
                  <strong className="text-ink">{i.reg}</strong> · {describe(i)}
                </p>
              ))}
              <p className="text-xs text-muted">Left {fmtDateTime(b.created_at)}</p>
            </div>
            <div className="text-sm sm:text-right">
              <p className="font-display text-xl font-bold">{money(b.value)}</p>
              <p className={`font-semibold ${b.ordered ? "text-[#1f7a3d]" : "text-[#8a4a12]"}`}>{b.ordered ? "✓ Ordered" : "✗ Not ordered yet"}</p>
              <p className="text-xs text-muted">
                {b.reminders} of 3 reminders sent{b.stopped ? " · asked us to stop" : ""}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
