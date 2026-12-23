"use client";

import { currentSeason } from "@/lib/seasonal";
import { useEffect, useState } from "react";
import { PlatePreview } from "@/components/PlatePreview";
import { useCart } from "@/lib/cart";
import Link from "next/link";
import { type CartItem, SHOW_MAX, cleanShowText, isValidShowText, qualifiesForFreePlate } from "@/lib/plates";
import { isLiveSaleOn, liveSale } from "@/lib/site";

// The TikTok Live sale in the basket and at checkout: any order with at least
// one 3D gel (or above) pair can claim ONE free show plate with any name or text. The order
// route checks the same rule, so it can't be claimed without a pair.
const DISMISS_KEY = "pu-free-plate-not-now";

export function FreePlateOffer() {
  const { items, add, remove } = useCart();
  const [text, setText] = useState("");
  const [colour, setColour] = useState<"front" | "rear">("rear");
  const [error, setError] = useState("");
  // "Not now" hides it in the basket and at checkout for this visit.
  // The basket is only known in the browser (nothing shows before it loads),
  // so reading sessionStorage here can't make the page differ from the server's.
  const [dismissed, setDismissed] = useState(() => {
    try {
      return typeof window !== "undefined" && Boolean(sessionStorage.getItem(DISMISS_KEY));
    } catch {
      return false;
    }
  });

  // One free plate per order, for an order with a 3D gel (or above) pair.
  const hasPair = items.some(qualifiesForFreePlate);
  const standardPair = items.some((i) => i.type !== "show" && i.which === "pair" && !i.freePlate && !i.keepsake && i.style === "standard");
  const allowed = hasPair ? 1 : 0;
  const claimed = items.filter((i) => i.freePlate).length;
  // A free plate whose pair has gone (removed, or the sale ended) goes too.
  useEffect(() => {
    items
      .filter((i) => i.freePlate)
      .slice(isLiveSaleOn() ? allowed : 0)
      .forEach((i) => remove(i.id));
  }, [items, allowed, remove]);
  if (!liveSale || !isLiveSaleOn()) return null;
  // Standard plates only: tell them how to get the free plate.
  if (!allowed)
    return standardPair ? (
      <div className="mt-6 rounded-3xl border border-[#e8d89a] bg-[#fdf8e7] p-4 text-sm">
        🎁 <strong>Want a FREE show plate?</strong> It comes with any <strong>3D gel or 4D pair</strong> (not standard printed plates).{" "}
        <Link href="/design?style=3d-gel" className="font-semibold text-gold underline">
          Upgrade to 3D gel
        </Link>
      </div>
    ) : null;

  if (dismissed && claimed < allowed) return null;
  if (claimed >= allowed)
    return (
      <div className="mt-6 rounded-3xl border border-[#cfe6d4] bg-[#f1faf3] p-4 text-sm font-semibold">
        ✓ Your FREE show plate is in your basket below. {liveSale.name}: use <strong>{liveSale.code}</strong> at checkout for {currentSeason().percent}% off too.
      </div>
    );

  const plate: CartItem = {
    type: "show",
    id: "",
    reg: text || "YOUR NAME",
    size: "standard",
    material: "standard",
    style: "standard",
    which: colour,
    badge: "none",
    border: "none",
    fixing: "none",
    qty: 1,
    freePlate: true,
  };

  return (
    <aside className="slide-in-left mt-6 overflow-hidden rounded-3xl border-2 border-gold bg-[#fdf8e7]">
      <div className="grid gap-4 p-5 sm:grid-cols-[1fr_260px] sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-gold">📺 {liveSale.name}</p>
          <p className="font-display text-2xl font-bold uppercase">🎁 Claim your FREE show plate</p>
          <p className="mt-1 text-sm text-muted">
            Your order comes with one free show plate for your room, garage or as a gift. Put any name or text on it (up to {SHOW_MAX} characters).
          </p>
          <input
            className="field mt-3 h-12 text-center font-bold uppercase tracking-wider"
            placeholder="Type a name"
            value={text}
            maxLength={SHOW_MAX}
            onChange={(e) => {
              setText(cleanShowText(e.target.value.toUpperCase()));
              setError("");
            }}
            aria-label="Text for your free show plate"
          />
          <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Show plate colour">
            {(
              [
                ["front", "White"],
                ["rear", "Yellow"],
              ] as const
            ).map(([id, name]) => (
              <button key={id} type="button" aria-pressed={colour === id} className="option px-4 py-2 text-sm font-semibold" onClick={() => setColour(id)}>
                {name}
              </button>
            ))}
          </div>
          {error && <p className="mt-2 text-sm font-medium text-red-700">{error}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="btn btn-gold px-5 py-2.5"
              onClick={() => {
                const t = text.trim();
                if (!isValidShowText(t)) return setError("Please type the name or text you want on your plate.");
                add({ ...plate, reg: t });
                setText("");
              }}
            >
              Claim my free plate
            </button>
            <button
              type="button"
              className="text-sm text-muted underline"
              onClick={() => {
                setDismissed(true);
                try {
                  sessionStorage.setItem(DISMISS_KEY, "1");
                } catch {}
              }}
            >
              Not now
            </button>
          </div>
          <p className="mt-3 text-xs text-muted">Standard printed show plate, one plate. Show plates are not road legal.</p>
        </div>
        <div className="flex h-28 items-center justify-center rounded-2xl bg-white/70 p-3 sm:h-40">
          <PlatePreview config={plate} side={colour} className="h-full max-h-full w-full drop-shadow-md" style={{ maxWidth: "none" }} />
        </div>
      </div>
    </aside>
  );
}
