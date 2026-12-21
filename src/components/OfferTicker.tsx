"use client";

import { useEffect, useState } from "react";

// One offer at a time, swapping every few seconds (homepage, phones).
export function OfferTicker({ items }: { items: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 2800);
    return () => clearInterval(t);
  }, [items.length]);
  return (
    <div className="mx-auto mt-5 flex h-10 max-w-sm items-center justify-center xl:hidden" aria-live="off">
      <p key={i} className="hero-bubble w-fit rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg shadow-black/30">
        {items[i]}
      </p>
    </div>
  );
}
