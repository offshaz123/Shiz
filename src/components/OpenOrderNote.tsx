"use client";

import { useEffect, useState } from "react";

// An order they went to pay for but haven't finished: remembered in this
// browser for 3 days, with a link back to it (it opens a fresh payment page;
// paying on an older one still counts).
const KEY = "platedup-open-order";
type Open = { ref: string; url: string; until: number };

export function rememberOpenOrder(ref: string, url: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ref, url, until: Date.now() + 3 * 86_400_000 }));
  } catch {}
}

export function forgetOpenOrder(ref?: string) {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) ?? "null") as Open | null;
    if (!ref || o?.ref === ref) localStorage.removeItem(KEY);
  } catch {}
}

export function OpenOrderNote() {
  const [open, setOpen] = useState<Open | null>(null);
  useEffect(() => {
    try {
      const o = JSON.parse(localStorage.getItem(KEY) ?? "null") as Open | null;
      const url = o && typeof o.url === "string" && o.url.startsWith(window.location.origin) ? o.url : null;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the saved order after hydration
      if (o && url && o.until > Date.now()) setOpen(o);
      else localStorage.removeItem(KEY);
    } catch {}
  }, []);
  if (!open) return null;
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#e8c65a] bg-[#fdf8e7] p-4">
      <p className="text-sm">
        <strong>Your order {open.ref} is waiting for payment.</strong> It&apos;s saved for you: finish it any time in the next few days.
      </p>
      <div className="flex gap-2">
        <a href={open.url} className="btn btn-gold rounded-lg px-4 py-2 text-sm">
          Finish paying
        </a>
        <button type="button" onClick={() => (forgetOpenOrder(), setOpen(null))} className="rounded-lg border border-line bg-white px-3 py-2 text-sm">
          Dismiss
        </button>
      </div>
    </div>
  );
}

// On the thank-you page: the order is done, so stop showing the note.
export function ForgetOpenOrder({ orderRef }: { orderRef: string }) {
  useEffect(() => forgetOpenOrder(orderRef), [orderRef]);
  return null;
}
