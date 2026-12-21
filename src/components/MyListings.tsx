"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Row = { id: number; reg: string; price: string; status: "listed" | "sold" | "pending"; date: string };
const label = { listed: "For sale on the website", sold: "Sold", pending: "Taken down" };
const badge = { listed: "bg-[#e7f6ec] text-[#1f7a3d]", sold: "bg-[#e8f0fe] text-[#1a4fb5]", pending: "bg-[#f3f3f3] text-[#555]" };

// My Account → My Plates for Sale: change the price, mark sold, take down or relist.
export function MyListings({ rows }: { rows: Row[] }) {
  const router = useRouter();
  const [prices, setPrices] = useState<Record<number, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(body: Record<string, unknown>) {
    setBusy(true);
    setError("");
    const res = await fetch("/api/my-listings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    setBusy(false);
    if (!res?.ok) setError((res && (await res.json().catch(() => ({}))).error) || "Something went wrong");
    router.refresh();
  }

  const btn = "rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50";
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted">Plates you&apos;ve put up for sale. Buyers contact us and we&apos;ll get in touch with you.</p>
        <Link href="/private-plates#sell" className="btn btn-dark text-sm">
          + Sell another plate
        </Link>
      </div>
      {error && <p className="text-sm font-semibold text-[#b42318]">{error}</p>}
      {rows.length === 0 ? (
        <div className="rounded-2xl border border-line bg-white p-10 text-center">
          <p className="font-display text-2xl font-bold">No plates for sale yet</p>
          <p className="mt-2 text-muted">Got a private registration you don&apos;t use? See what it&apos;s worth and list it for free.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {rows.map((r) => {
            const price = prices[r.id] ?? r.price;
            return (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-5">
                <div>
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-black/20 bg-[#f6c800] px-2.5 py-1 font-display text-xl font-bold tracking-wider">{r.reg}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${badge[r.status]}`}>{label[r.status]}</span>
                  </p>
                  <p className="mt-1 text-xs text-muted">Listed {r.date}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="flex items-center gap-1 text-sm font-semibold">
                    £
                    <input
                      value={price}
                      onChange={(e) => setPrices((p) => ({ ...p, [r.id]: e.target.value }))}
                      inputMode="decimal"
                      className="field w-28 py-2"
                      aria-label={`Price for ${r.reg}`}
                    />
                  </label>
                  {price !== r.price && (
                    <button type="button" disabled={busy} onClick={() => send({ id: r.id, price })} className={`${btn} border-[#9fd3ae] text-[#1f7a3d]`}>
                      Save price
                    </button>
                  )}
                  {r.status === "listed" ? (
                    <>
                      <button type="button" disabled={busy} onClick={() => send({ id: r.id, action: "sold" })} className={btn}>
                        Mark sold
                      </button>
                      <button type="button" disabled={busy} onClick={() => send({ id: r.id, action: "remove" })} className={btn}>
                        Take down
                      </button>
                    </>
                  ) : (
                    <button type="button" disabled={busy} onClick={() => send({ id: r.id, action: "list", price })} className={btn}>
                      Put back up for sale
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
