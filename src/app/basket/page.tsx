"use client";

import { WhyLeaving } from "@/components/WhyLeaving";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LookPreview, lookCaption } from "@/components/CarPreview";
import { PlatePreview } from "@/components/PlatePreview";
import { useCart } from "@/lib/cart";
import { FREE_DELIVERY_FROM, delivery, deliveryPrice, describe, fixings, money, unitPrice } from "@/lib/plates";
import { currentSeason } from "@/lib/seasonal";
import { KlarnaNote } from "@/components/Klarna";
import { ShowPlateOffer } from "@/components/ShowPlateOffer";
import { FreePlateOffer } from "@/components/FreePlateOffer";
import { ComebackLoader } from "@/components/ComebackLoader";
import { OpenOrderNote } from "@/components/OpenOrderNote";

export default function BasketPage() {
  const { items, ready, subtotal, setQty, remove, setFixing } = useCart();
  const [shownId, setShownId] = useState<string>();
  // A small celebration when they arrive straight from "Add to Basket".
  const [justAdded, setJustAdded] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("added")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read from the address after hydration
      setJustAdded(true);
      window.history.replaceState(null, "", "/basket");
    }
  }, []);
  // Plates without fixings the customer has said "no thanks" to.
  const [noFixings, setNoFixings] = useState<string[]>([]);

  if (!ready) return <div className="min-h-[50vh]" />;

  if (items.length === 0)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <OpenOrderNote />
        <ComebackLoader />
        <h1 className="font-display text-4xl font-bold uppercase">Your basket is empty</h1>
        <p className="mt-3 text-muted">Design your plates in under a minute.</p>
        <Link href="/design" className="btn btn-gold mt-8">
          Design Your Plate
        </Link>
      </div>
    );

  // The show plate copy isn't shown on the car.
  const previewable = items.filter((i) => !i.keepsake && !i.freePlate);
  const shown = previewable.find((i) => i.id === shownId) ?? previewable[0] ?? items[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <OpenOrderNote />
      <ComebackLoader />
      {justAdded && (
        <p role="status" className="added-pop mb-4 rounded-2xl border border-[#cfe6d4] bg-[#f1faf3] p-3 text-center font-semibold text-[#1f5f33]">
          <span aria-hidden>🎉</span> Added to your basket! Nice choice.
        </p>
      )}
      <h1 className="font-display text-3xl font-bold uppercase sm:text-4xl">Your basket</h1>
      <p className="mt-2 text-sm font-semibold">🎁 A FREE surprise gift is packed with every order.</p>

      {/* The finished plate on a car (or on its own for bike and 4x4 plates), before they pay. */}
      <section className="mt-6">
        <LookPreview config={shown} />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted">{lookCaption(shown)}</p>
          {previewable.length > 1 && (
            <div className="flex flex-wrap gap-2" aria-label="Show plate">
              {previewable.map((i) => (
                <button
                  key={i.id}
                  type="button"
                  onClick={() => setShownId(i.id)}
                  aria-pressed={shown.id === i.id}
                  className="option whitespace-pre px-3 py-1.5 text-sm font-semibold"
                >
                  {i.reg}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <FreePlateOffer />
      <ShowPlateOffer />

      <ul className="mt-8 space-y-4">
        {items.map((item) => (
          <li key={item.id} className="grid gap-5 rounded-3xl border border-line bg-white p-5 sm:grid-cols-[220px_1fr]">
            <div className="rounded-2xl bg-surface p-3">
              <PlatePreview config={item} side={item.which === "front" ? "front" : "rear"} className="mx-auto max-h-28 w-full" />
            </div>
            <div className="flex flex-col justify-between gap-4">
              <div>
                <p className="whitespace-pre font-display text-2xl font-bold">{item.reg}</p>
                <p className="text-sm text-muted">{describe(item)}</p>
              </div>
              {item.fixing === "none" && item.type !== "show" && !item.keepsake && !item.freePlate && !noFixings.includes(item.id) && (
                <div className="rounded-2xl border border-[#e8d89a] bg-[#fdf8e7] p-4">
                  <p className="font-semibold">Need something to fit them?</p>
                  <p className="mt-0.5 text-sm text-muted">
                    These plates come without fixings. Add them now so you can fit your plates the day they arrive.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {fixings
                      .filter((f) => f.id !== "none")
                      .map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          className="btn btn-white px-3 py-2 text-sm"
                          onClick={() => setFixing(item.id, f.id)}
                        >
                          + {f.name} {money(f.price)}
                        </button>
                      ))}
                    <button
                      type="button"
                      className="px-2 py-2 text-sm text-muted underline"
                      onClick={() => setNoFixings((n) => [...n, item.id])}
                    >
                      No thanks
                    </button>
                  </div>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className={`flex items-center rounded-full border border-line ${item.freePlate ? "invisible" : ""}`}>
                  <button
                    type="button"
                    className="h-11 w-11 text-xl"
                    onClick={() => setQty(item.id, item.qty - 1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-semibold" aria-live="polite">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    className="h-11 w-11 text-xl"
                    onClick={() => setQty(item.id, item.qty + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <button type="button" className="text-sm text-muted underline" onClick={() => remove(item.id)}>
                    Remove
                  </button>
                  <p className="font-display text-2xl font-bold">{item.freePlate ? "FREE" : money(unitPrice(item) * item.qty)}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 rounded-3xl border border-line bg-surface p-6 sm:ml-auto sm:max-w-sm">
        <div className="flex justify-between">
          <span className="text-muted">Subtotal</span>
          <span className="font-display text-2xl font-bold">{money(subtotal)}</span>
        </div>
        {subtotal < FREE_DELIVERY_FROM ? (
          <div className="mt-3 rounded-xl border border-[#e8d89a] bg-[#fdf8e7] p-3">
            <p className="text-sm">
              Add <strong>{money(FREE_DELIVERY_FROM - subtotal)}</strong> more for <strong>FREE tracked delivery</strong>
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white" aria-hidden>
              <div className="gold-bg h-full rounded-full" style={{ width: `${Math.round((subtotal / FREE_DELIVERY_FROM) * 100)}%` }} />
            </div>
            <p className="mt-2 text-xs text-muted">Try 3D Gel or 4D, or add fixings or a flag.</p>
          </div>
        ) : (
          <p className="mt-3 text-sm font-semibold text-[#1f7a3d]">✓ You get FREE tracked delivery</p>
        )}
        <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">{delivery[0].name} ({delivery[0].note})</dt>
            <dd className="font-semibold">{deliveryPrice("standard", subtotal) ? money(deliveryPrice("standard", subtotal)) : "FREE"}</dd>
          </div>
          <div className="flex justify-between text-base">
            <dt className="font-semibold">Total to pay</dt>
            <dd className="font-display text-2xl font-bold">{money(subtotal + deliveryPrice("standard", subtotal))}</dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted">
          UK mainland price. At checkout you can also pick next day delivery ({money(delivery[1].price)}) or collect from Romford ({money(delivery[2].price)}).
        </p>
        {/* People tap this box, so it goes to checkout with the code already on. */}
        <Link href={`/checkout?code=${encodeURIComponent(currentSeason().code)}`} className="mt-3 block rounded-xl border border-[#cfe6d4] bg-[#f1faf3] p-3 text-sm">
          💷 <strong>{currentSeason().percent}% off</strong> with code <strong>{currentSeason().code}</strong>: <span className="font-semibold underline">tap here to use it at checkout ›</span>
        </Link>
        <KlarnaNote amount={subtotal} className="mt-4" />
        <Link href={`/checkout?code=${encodeURIComponent(currentSeason().code)}`} className="btn btn-gold mt-5 w-full">
          Checkout
        </Link>
        <p className="mt-2 text-center text-xs text-muted">🔒 Secure checkout · Card, Apple Pay, Google Pay or Klarna</p>
        <Link href="/design" className="mt-3 block text-center text-sm font-semibold underline underline-offset-4">
          Add another plate
        </Link>
        <WhyLeaving />
      </div>
    </div>
  );
}
