"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Row = {
  id: number;
  reg: string;
  wants: "sell" | "value";
  asking: string;
  price: string; // pounds, "" if not set
  heldOn: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  status: "pending" | "listed" | "sold" | "hidden";
  date: string;
};

const badge = {
  pending: "bg-[#fff5ec] text-[#8a4a12]",
  listed: "bg-[#e7f6ec] text-[#1f7a3d]",
  sold: "bg-[#e8f0fe] text-[#1a4fb5]",
  hidden: "bg-[#f3f3f3] text-[#555]",
};
const label = { pending: "Taken down by seller", listed: "On the website", sold: "Sold", hidden: "Hidden by you" };

// Admin → Sell & value: registrations people want to sell or have valued.
export function ListingManager({ rows }: { rows: Row[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [prices, setPrices] = useState<Record<number, string>>({});

  async function send(body: Record<string, unknown>) {
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/listings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setBusy(false);
    if (!res.ok) setError((await res.json().catch(() => ({}))).error ?? "Something went wrong");
    router.refresh();
  }

  const btn = "rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50";
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="border-b border-line px-5 py-4">
        <h2 className="font-display text-2xl font-bold">Sell &amp; value</h2>
        <p className="text-sm text-muted">
          Registrations sent from the Sell &amp; value page. Email the person a valuation, type the website price and press &quot;List on
          website&quot; to show it on <Link href="/private-plates" className="underline">Private plates</Link>. Only the reg and price are shown publicly.
        </p>
        {error && <p className="mt-2 text-sm font-semibold text-[#b42318]">{error}</p>}
      </div>
      {rows.length === 0 ? (
        <p className="p-5 text-muted">Nothing yet. They&apos;ll appear here when someone uses the Sell &amp; value page.</p>
      ) : (
        <ul className="divide-y divide-line">
          {rows.map((r) => {
            const price = prices[r.id] ?? r.price;
            return (
              <li key={r.id} className="flex flex-wrap items-start justify-between gap-4 p-5">
                <div className="min-w-0 max-w-xl">
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-black/20 bg-[#f6c800] px-2.5 py-1 font-display text-lg font-bold tracking-wider">{r.reg}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${badge[r.status]}`}>{label[r.status]}</span>
                    <span className="text-sm font-semibold">{r.wants === "sell" ? "Wants to sell" : "Valuation only"}</span>
                  </p>
                  <p className="mt-2 text-sm">
                    {r.name} · <a href={`mailto:${r.email}?subject=${encodeURIComponent(`Your valuation for ${r.reg}`)}`} className="underline">{r.email}</a>
                    {r.phone && (
                      <>
                        {" · "}
                        <a href={`https://wa.me/${r.phone.replace(/\D/g, "").replace(/^0/, "44")}`} className="underline">
                          {r.phone}
                        </a>
                      </>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    On {r.heldOn}
                    {r.asking && ` · hoping for ${r.asking}`} · {r.date}
                  </p>
                  {r.notes && <p className="mt-1 whitespace-pre-line text-sm">{r.notes}</p>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="flex items-center gap-1 text-sm font-semibold">
                    £
                    <input
                      value={price}
                      onChange={(e) => setPrices((p) => ({ ...p, [r.id]: e.target.value }))}
                      inputMode="decimal"
                      className="field w-28 py-2"
                      placeholder="Price"
                      aria-label={`Website price for ${r.reg}`}
                    />
                  </label>
                  {r.status !== "listed" && (
                    <button type="button" disabled={busy} onClick={() => send({ id: r.id, status: "listed", price })} className={`${btn} border-[#9fd3ae] text-[#1f7a3d]`}>
                      List on website
                    </button>
                  )}
                  {r.status === "listed" && price !== r.price && (
                    <button type="button" disabled={busy} onClick={() => send({ id: r.id, price })} className={btn}>
                      Save price
                    </button>
                  )}
                  {r.status === "listed" && (
                    <button type="button" disabled={busy} onClick={() => send({ id: r.id, status: "sold" })} className={btn}>
                      Mark sold
                    </button>
                  )}
                  {r.status !== "hidden" && r.status !== "sold" && (
                    <button type="button" disabled={busy} onClick={() => send({ id: r.id, status: "hidden" })} className={btn}>
                      Hide
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => confirm(`Delete ${r.reg} for good?`) && send({ id: r.id, action: "delete" })}
                    className={`${btn} text-[#b42318]`}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
