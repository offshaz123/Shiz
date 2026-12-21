"use client";

import { useState } from "react";
import { PlatePreview } from "./PlatePreview";
import { defaultConfig, formatReg, isValidReg } from "@/lib/plates";
import { trackLead } from "@/lib/track";

// Sell & value (/sell-plate): type the registration, choose sell or value,
// leave contact details. Saved for the shop in Admin → Sell & value.
export function SellForm() {
  const [reg, setReg] = useState("");
  const [wants, setWants] = useState<"sell" | "value">("sell");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const shown = formatReg(reg);

  if (done)
    return (
      <div className="rounded-3xl border border-line bg-white p-6 text-center shadow-xl shadow-black/5">
        <PlatePreview config={{ ...defaultConfig, reg: done }} side="rear" className="mx-auto w-full max-w-sm drop-shadow-md" />
        <h2 className="mt-5 font-display text-2xl font-bold">Thanks, we&apos;ve got {done}</h2>
        <p className="mt-2 text-muted">
          We&apos;ll look at it and send you a free valuation by email, usually within one working day. If you want to sell, we&apos;ll
          agree the price with you before it goes on the website.
        </p>
      </div>
    );

  return (
    <form
      data-clarity-mask="true"
      className="space-y-4 rounded-3xl border border-line bg-white p-5 shadow-xl shadow-black/5 sm:p-6"
      onSubmit={async (e) => {
        e.preventDefault();
        setError("");
        if (!isValidReg(reg)) return setError("Please type a real UK registration, e.g. AB12 CDE or K1 NGS.");
        const f = Object.fromEntries(new FormData(e.currentTarget));
        setBusy(true);
        const res = await fetch("/api/sell", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...f, reg, wants }),
        }).catch(() => null);
        setBusy(false);
        const body = res ? await res.json().catch(() => ({})) : {};
        if (!res?.ok) return setError(body.error ?? "We couldn't send that. Please try again or WhatsApp us.");
        trackLead(wants === "sell" ? "Sell plate" : "Plate valuation");
        setDone(body.reg ?? shown);
      }}
    >
      <PlatePreview config={{ ...defaultConfig, reg: shown || "YOUR REG" }} side="rear" className="mx-auto w-full max-w-sm drop-shadow-md" />
      <label className="block">
        <span className="text-sm font-semibold">Your registration *</span>
        <input
          value={reg}
          onChange={(e) => setReg(e.target.value.toUpperCase().slice(0, 9))}
          className="field mt-1 text-center font-display text-2xl font-bold uppercase tracking-wider"
          placeholder="AB12 CDE"
          autoComplete="off"
          required
        />
      </label>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="What would you like?">
        {(
          [
            ["sell", "Sell my plate"],
            ["value", "Just value it"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={wants === id}
            onClick={() => setWants(id)}
            className={`rounded-xl border px-3 py-3 font-semibold transition-colors ${wants === id ? "gold-bg border-transparent shadow-sm" : "border-line bg-white hover:bg-surface"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">It&apos;s on</span>
          <select name="held_on" className="field mt-1" defaultValue="vehicle">
            <option value="vehicle">A vehicle</option>
            <option value="certificate">A retention certificate</option>
          </select>
        </label>
        {wants === "sell" && (
          <label className="block">
            <span className="text-sm font-semibold">Hoping for (optional)</span>
            <input name="asking" inputMode="decimal" className="field mt-1" placeholder="£" maxLength={10} />
          </label>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold">Your name *</span>
          <input name="name" className="field mt-1" maxLength={100} autoComplete="name" required />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Phone</span>
          <input name="phone" type="tel" className="field mt-1" maxLength={40} autoComplete="tel" />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-semibold">Email *</span>
        <input name="email" type="email" className="field mt-1" maxLength={190} autoComplete="email" required />
      </label>
      <label className="block">
        <span className="text-sm font-semibold">Anything else? (optional)</span>
        <textarea name="notes" rows={2} className="field mt-1" maxLength={1000} />
      </label>
      {error && <p className="text-sm font-semibold text-[#b42318]">{error}</p>}
      <button type="submit" disabled={busy} className="btn btn-dark w-full disabled:opacity-60">
        {busy ? "Sending…" : wants === "sell" ? "Get my free valuation & sell" : "Get my free valuation"}
      </button>
      <p className="text-center text-xs text-muted">Free, no obligation. We never show your name or details on the website.</p>
    </form>
  );
}
