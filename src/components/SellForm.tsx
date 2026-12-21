"use client";

import Link from "next/link";
import { useState } from "react";
import { PlatePreview } from "./PlatePreview";
import { estimatePlateValue } from "@/lib/plate-value";
import { defaultConfig, formatReg, isValidReg } from "@/lib/plates";
import { trackLead } from "@/lib/track";

// Sell & Value (on /private-plates): type a registration to see a rough estimate,
// then (with an account) list it at your own price. It goes live at once.
export function SellForm({ loggedIn, initialReg = "" }: { loggedIn: boolean; initialReg?: string }) {
  const [reg, setReg] = useState(initialReg.toUpperCase().slice(0, 9));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const valid = isValidReg(reg);
  const shown = valid ? formatReg(reg) : reg;
  const estimate = estimatePlateValue(reg);
  const back = `/private-plates${valid ? `?reg=${encodeURIComponent(formatReg(reg))}` : ""}#sell`;

  if (done)
    return (
      <div className="rounded-3xl border border-line bg-white p-6 text-center shadow-xl shadow-black/5">
        <PlatePreview config={{ ...defaultConfig, reg: done }} side="rear" className="mx-auto w-full max-w-sm drop-shadow-md" />
        <h2 className="mt-5 font-display text-2xl font-bold">🎉 {done} is for sale!</h2>
        <p className="mt-2 text-muted">It&apos;s on our Private Plates page now. When a buyer gets in touch we&apos;ll contact you. You can change the price any time in your account.</p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <Link href="/private-plates" className="btn btn-dark">
            See it on the website
          </Link>
          <Link href="/account?tab=plates" className="btn btn-white">
            My plates for sale
          </Link>
        </div>
      </div>
    );

  return (
    <form
      data-clarity-mask="true"
      className="space-y-4 rounded-3xl border border-line bg-white p-5 shadow-xl shadow-black/5 sm:p-6"
      onSubmit={async (e) => {
        e.preventDefault();
        setError("");
        if (!valid) return setError("Please type a real UK registration, e.g. AB12 CDE or K1 NGS.");
        const f = Object.fromEntries(new FormData(e.currentTarget));
        setBusy(true);
        const res = await fetch("/api/sell", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...f, owner: f.owner === "on", reg }),
        }).catch(() => null);
        setBusy(false);
        const body = res ? await res.json().catch(() => ({})) : {};
        if (!res?.ok) return setError(body.error ?? "We couldn't list that. Please try again or WhatsApp us.");
        trackLead("Plate listed for sale");
        setDone(body.reg ?? shown);
      }}
    >
      <PlatePreview config={{ ...defaultConfig, reg: shown || "YOUR REG" }} side="rear" className="mx-auto w-full max-w-sm drop-shadow-md" />
      <label className="block">
        <span className="text-sm font-semibold">Your registration</span>
        <input
          value={reg}
          onChange={(e) => {
            setReg(e.target.value.toUpperCase().slice(0, 9));
            setError("");
          }}
          className="field mt-1 text-center font-display text-2xl font-bold uppercase tracking-wider"
          placeholder="AB12 CDE"
          autoComplete="off"
          autoCapitalize="characters"
          required
        />
      </label>

      {estimate ? (
        <div className="rounded-2xl bg-gold-soft p-4 text-center">
          <p className="text-sm font-semibold text-gold">Estimated value</p>
          <p className="font-display text-3xl font-bold">
            £{estimate.low.toLocaleString("en-GB")} – £{estimate.high.toLocaleString("en-GB")}
          </p>
          <p className="mt-1 text-xs text-muted">A rough guide from its length and style ({estimate.reasons.join(", ")}). You choose your own price.</p>
        </div>
      ) : (
        reg.length >= 2 && <p className="text-center text-sm text-muted">Keep typing your full registration to see its estimated value.</p>
      )}

      {!loggedIn ? (
        <div className="rounded-2xl border border-line p-4 text-center">
          <p className="font-semibold">Want to sell it? List it on PlatedUp for free.</p>
          <p className="mt-1 text-sm text-muted">Make a free account so you can change your price or take it down any time.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Link href={`/signup?next=${encodeURIComponent(back)}`} className="btn btn-dark">
              Create account
            </Link>
            <Link href={`/login?next=${encodeURIComponent(back)}`} className="btn btn-white">
              Log in
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold">Your price *</span>
              <input name="price" inputMode="decimal" className="field mt-1" placeholder={estimate ? `e.g. ${estimate.high}` : "£"} maxLength={10} required />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">It&apos;s on</span>
              <select name="held_on" className="field mt-1" defaultValue="vehicle">
                <option value="vehicle">A vehicle</option>
                <option value="certificate">A retention certificate</option>
              </select>
            </label>
          </div>
          <label className="block">
            <span className="text-sm font-semibold">Phone (so we can reach you when a buyer is interested)</span>
            <input name="phone" type="tel" className="field mt-1" maxLength={40} autoComplete="tel" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Anything else? (optional, only we see this)</span>
            <textarea name="notes" rows={2} className="field mt-1" maxLength={500} />
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" name="owner" className="mt-1" required />
            <span>I own this registration (or have the owner&apos;s permission) and can transfer it through the DVLA.</span>
          </label>
          {error && <p className="text-sm font-semibold text-[#b42318]">{error}</p>}
          <button type="submit" disabled={busy} className="btn btn-dark w-full disabled:opacity-60">
            {busy ? "Listing…" : "List my plate for sale"}
          </button>
          <p className="text-center text-xs text-muted">Free to list. Only the registration and price show on the website, never your details.</p>
        </>
      )}
    </form>
  );
}
