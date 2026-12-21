"use client";

import Link from "next/link";
import { useState } from "react";
import { PlatePreview } from "./PlatePreview";
import { type PlateConfig, cleanShowText, defaultConfig, formatReg, isValidReg } from "@/lib/plates";
import { site } from "@/lib/site";
import { trackLead } from "@/lib/track";

// "Find your new reg": the customer types the registration or word they want,
// sees it on a plate, and asks us for the price. We check it, send the price,
// buy it for them and make their plates. Everything stays on our site.
export function RegFinder() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", budget: "", notes: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  const typed = cleanShowText(text.toUpperCase());
  const real = isValidReg(typed);
  const shown = real ? formatReg(typed) : typed.trim();
  const config: PlateConfig = { ...defaultConfig, style: "3d-gel", reg: shown || "YOUR REG", type: real || !shown ? "legal" : "show" };
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/reg-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reg: shown, ...form }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(data.error ?? "Something went wrong. Please try again or WhatsApp us.");
    trackLead("reg-request");
    setDone(data.reg ?? shown);
  }

  if (done)
    return (
      <div className="rounded-3xl border border-line bg-white p-6 text-center shadow-xl shadow-black/5">
        <PlatePreview config={{ ...config, reg: done }} side="rear" className="mx-auto w-full max-w-md drop-shadow-md" />
        <h3 className="mt-5 font-display text-2xl font-bold">✅ We&apos;re on it!</h3>
        <p className="mt-2 text-muted">
          We&apos;ll check <strong className="text-ink">{done}</strong> and send the price to <strong className="text-ink">{form.email}</strong>,
          usually the same working day. If it&apos;s taken, we&apos;ll suggest close matches.
        </p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <Link href={`/design?reg=${encodeURIComponent(done)}`} className="btn btn-dark">
            Design plates for it
          </Link>
          <button type="button" className="btn btn-white" onClick={() => { setDone(""); setText(""); setOpen(false); }}>
            Ask about another
          </button>
        </div>
      </div>
    );

  return (
    <form onSubmit={send} className="rounded-3xl border border-line bg-white p-5 shadow-xl shadow-black/5 sm:p-6">
      <PlatePreview config={config} side="rear" className="mx-auto w-full max-w-md drop-shadow-md" />
      <label htmlFor="find-reg" className="mt-5 block text-sm font-semibold">
        The registration, name or word you want
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="find-reg"
          value={text}
          onChange={(e) => {
            setText(e.target.value.toUpperCase().slice(0, 12));
            setError("");
          }}
          placeholder="e.g. K1 NGS, SHAZ or your initials"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          className="field h-14 flex-1 text-center text-xl font-bold uppercase tracking-[0.12em] placeholder:text-base placeholder:font-semibold placeholder:normal-case placeholder:tracking-normal placeholder:text-black/35"
        />
      </div>
      {!open ? (
        <button
          type="button"
          className="btn btn-gold mt-4 h-14 w-full rounded-xl text-base"
          onClick={() => (shown ? setOpen(true) : setError("Type the registration or word you're looking for first"))}
        >
          Get the price <span aria-hidden>→</span>
        </button>
      ) : (
        <div className="mt-4 grid gap-3">
          <p className="rounded-xl bg-gold-soft p-3 text-sm">
            We&apos;ll check <strong>{shown}</strong> and close matches, then send you the price. No obligation.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="field" placeholder="Your name" value={form.name} onChange={set("name")} autoComplete="name" required />
            <input className="field" type="email" placeholder="Email" value={form.email} onChange={set("email")} autoComplete="email" required />
            <input className="field" type="tel" placeholder="Phone (optional)" value={form.phone} onChange={set("phone")} autoComplete="tel" />
            <input className="field" placeholder="Budget (optional), e.g. £500" value={form.budget} onChange={set("budget")} />
          </div>
          <textarea className="field min-h-20 py-3" placeholder="Anything else? e.g. close matches are fine (optional)" value={form.notes} onChange={set("notes")} maxLength={500} />
          <button type="submit" disabled={busy} className="btn btn-gold h-14 w-full rounded-xl text-base disabled:opacity-60">
            {busy ? "Sending…" : "Send me the price"}
          </button>
        </div>
      )}
      {error && <p className="mt-3 text-center text-sm font-medium text-red-700">{error}</p>}
      <p className="mt-3 text-center text-xs text-muted">
        Prefer to chat?{" "}
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi PlatedUp, I'm looking for a registration${shown ? `: ${shown}` : ""}. Can you get me a price?`)}`}
          className="font-semibold underline"
        >
          Ask us on WhatsApp
        </a>
      </p>
    </form>
  );
}
