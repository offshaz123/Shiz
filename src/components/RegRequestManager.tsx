"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Row = {
  id: number;
  reg: string;
  name: string;
  email: string;
  phone: string;
  budget: string;
  notes: string;
  status: "new" | "quoted" | "bought" | "closed";
  date: string;
};

const badge = {
  new: "bg-[#fff5ec] text-[#8a4a12]",
  quoted: "bg-[#e8f0fe] text-[#1a4fb5]",
  bought: "bg-[#e7f6ec] text-[#1f7a3d]",
  closed: "bg-[#f3f3f3] text-[#555]",
};
const label = { new: "New: send a price", quoted: "Price sent", bought: "Bought for them", closed: "Closed" };

// Admin → Sell & value → Price requests: registrations customers want us to
// find and buy. Check the reg, reply with your price, buy it once they've paid.
export function RegRequestManager({ rows }: { rows: Row[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(body: Record<string, unknown>) {
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/reg-requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setBusy(false);
    if (!res.ok) setError((await res.json().catch(() => ({}))).error ?? "Something went wrong");
    router.refresh();
  }

  const btn = "rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50";
  const waNumber = (p: string) => p.replace(/\D/g, "").replace(/^0/, "44");
  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-line bg-white">
      <div className="border-b border-line px-5 py-4">
        <h2 className="font-display text-2xl font-bold">Price requests</h2>
        <p className="mt-1 text-sm text-muted">
          Registrations customers want you to find. Check it, reply with your price, and buy it for them once they&apos;ve paid.
        </p>
        {error && <p className="mt-2 text-sm font-semibold text-red-700">{error}</p>}
      </div>
      {rows.length === 0 ? (
        <p className="px-5 py-6 text-sm text-muted">No requests yet.</p>
      ) : (
        <ul className="divide-y divide-line">
          {rows.map((r) => (
            <li key={r.id} className="grid gap-3 px-5 py-4 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#f6c500] px-2 py-0.5 font-mono text-lg font-bold tracking-wider">{r.reg}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge[r.status]}`}>{label[r.status]}</span>
                  {r.budget && <span className="text-sm text-muted">Budget: {r.budget}</span>}
                </p>
                <p className="mt-1 text-sm">
                  <strong>{r.name}</strong> · <a className="underline" href={`mailto:${r.email}?subject=${encodeURIComponent(`Your registration: ${r.reg}`)}`}>{r.email}</a>
                  {r.phone && (
                    <>
                      {" · "}
                      <a className="underline" href={`https://wa.me/${waNumber(r.phone)}`}>{r.phone}</a>
                    </>
                  )}
                  <span className="text-muted"> · {r.date}</span>
                </p>
                {r.notes && <p className="mt-1 text-sm text-muted">“{r.notes}”</p>}
              </div>
              <div className="flex flex-wrap gap-2">
                {r.status !== "quoted" && <button disabled={busy} className={btn} onClick={() => send({ id: r.id, status: "quoted" })}>Price sent</button>}
                {r.status !== "bought" && <button disabled={busy} className={btn} onClick={() => send({ id: r.id, status: "bought" })}>Bought</button>}
                {r.status !== "closed" && <button disabled={busy} className={btn} onClick={() => send({ id: r.id, status: "closed" })}>Close</button>}
                <button
                  disabled={busy}
                  className={`${btn} text-red-700`}
                  onClick={() => confirm(`Delete the request for ${r.reg}?`) && send({ id: r.id, action: "delete" })}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
