"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// Money page: an order with no postage price (Packlink didn't give one, or the
// label was bought elsewhere). Type what you paid and it counts straight away.
export function PostageInline({ orderRef, viaPacklink }: { orderRef: string; viaPacklink: boolean }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!value) return;
    setBusy(true);
    setError("");
    const res = await fetch(`/api/admin/orders/${orderRef}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "postage", postage: value }),
    });
    setBusy(false);
    if (!res.ok) return setError((await res.json().catch(() => ({}))).error ?? "Couldn't save");
    router.refresh();
  }
  return (
    <form onSubmit={save} className="inline-flex flex-col items-end gap-1">
      <span className="text-xs text-[#8a4a12]">{viaPacklink ? "No price from Packlink: add what you paid" : "Add what you paid"}</span>
      <span className="inline-flex items-center gap-1">
        <span className="font-bold">£</span>
        <input
          aria-label={`Postage paid for ${orderRef}`}
          className="h-9 w-20 rounded-lg border border-[#f1b56a] bg-white px-2 text-right"
          inputMode="decimal"
          placeholder="0.00"
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/[^0-9.]/g, "").slice(0, 7))}
        />
        <button type="submit" disabled={busy || !value} className="h-9 rounded-lg bg-ink px-3 text-xs font-semibold text-white disabled:opacity-50">
          {busy ? "…" : "Save"}
        </button>
      </span>
      {error && <span className="text-xs text-red-700">{error}</span>}
    </form>
  );
}
