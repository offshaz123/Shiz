"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { type Comeback, readComeback, saveComeback } from "@/lib/comeback";
import type { CartItem } from "@/lib/plates";

// Basket page: opened from the reminder email (?comeback=…), it puts their
// plates back and shows the offer. Otherwise it shows an offer still open.
export function ComebackLoader() {
  const { replaceAll, items, ready } = useCart();
  const [offer, setOffer] = useState<Comeback | null>(null);
  const [ended, setEnded] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (!ready || started.current) return;
    started.current = true;
    const t = new URLSearchParams(window.location.search).get("comeback");
    if (!t) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the saved offer after hydration
      setOffer(readComeback());
      return;
    }
    fetch(`/api/comeback?t=${encodeURIComponent(t)}`)
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { items?: CartItem[]; until?: string; emailHint?: string };
        if (!res.ok) return setEnded(true);
        if (data.items?.length && items.length === 0) replaceAll(data.items);
        // A later reminder: the basket is back, the 24-hour offer has ended.
        if (!data.until) return;
        const c = { t, until: data.until, emailHint: data.emailHint ?? "" };
        saveComeback(c);
        setOffer(c);
      })
      .catch(() => setEnded(true))
      .finally(() => window.history.replaceState(null, "", "/basket"));
  }, [ready, items.length, replaceAll]);

  if (ended)
    return (
      <div className="mb-6 rounded-2xl border border-[#e8d89a] bg-[#fdf8e7] p-4 text-center text-sm">
        <strong>That offer has ended</strong>, but you can still order your plates below.
      </div>
    );
  if (!offer) return null;
  const ends = new Date(offer.until).toLocaleString("en-GB", { weekday: "long", hour: "numeric", minute: "2-digit" });
  return (
    <div className="gold-bg mb-6 rounded-2xl p-5 text-center">
      <p className="font-display text-2xl font-bold uppercase">🎁 Your welcome back offer</p>
      <p className="mt-1 font-semibold">FREE tracked delivery + a FREE show plate of your reg</p>
      <p className="mt-1 text-sm">
        Added at checkout when you use {offer.emailHint || "the email we sent it to"}. Ends {ends}.
      </p>
    </div>
  );
}
