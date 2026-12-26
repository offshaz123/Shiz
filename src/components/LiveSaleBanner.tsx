import { currentSeason } from "@/lib/seasonal";
import Link from "next/link";
import { PlatePreview } from "./PlatePreview";
import { defaultConfig } from "@/lib/plates";
import { isLiveSaleOn, liveSale, offerEnds } from "@/lib/site";

// The sale on the homepage (lib/site liveSale): only while it's on. It dresses
// up as the Boxing Day sale while that runs (lib/seasonal).
export function LiveSaleBanner() {
  if (!liveSale || !isLiveSaleOn()) return null;
  const season = currentSeason();
  const boxing = season.name === "Boxing Day";
  const until = offerEnds();
  // A sale that ends at midnight ends on the day before.
  const ends = until ? new Date(until - 60_000).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/London" }) : "";
  if (!boxing)
    return (
      <section className="border-b border-line bg-[#fdf8e7] py-10 sm:py-14">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold">📺 {liveSale.name}</span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Buy a 3D or 4D pair, get a FREE show plate</h2>
            <ul className="mt-4 space-y-1.5 text-sm">
              <li>
                🎁 <strong>FREE show plate</strong> with any 3D or 4D pair
              </li>
              <li>
                💷 <strong>{season.percent}% OFF</strong> with code <strong>{liveSale.code}</strong>
              </li>
              <li>
                ✨ <strong>FREE surprise gift</strong> in every parcel
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link href="/design" className="btn btn-gold">
                Design my plates <span aria-hidden>→</span>
              </Link>
              <Link href="/live" className="text-sm font-semibold underline">
                How it works
              </Link>
            </div>
          </div>
          <Plates />
        </div>
      </section>
    );
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-br from-[#7a0f14] via-[#a3161c] to-[#5c0b10] py-10 text-white sm:py-14">
      {/* Soft gold sparkle, decoration only. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(circle at 12% 20%, #ffe9a8 0 2px, transparent 3px), radial-gradient(circle at 82% 30%, #ffe9a8 0 2px, transparent 3px), radial-gradient(circle at 45% 85%, #ffe9a8 0 2px, transparent 3px), radial-gradient(circle at 68% 65%, #fff 0 1.5px, transparent 2.5px), radial-gradient(circle at 28% 60%, #fff 0 1.5px, transparent 2.5px)" }} />
      <div className="relative mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-[#ffe9a8] px-4 py-1.5 text-sm font-bold text-[#5c0b10]">🎁 BOXING DAY SALE</span>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-6xl">
            <span className="text-[#ffe9a8]">{season.percent}% OFF</span> everything
          </h2>
          <p className="mt-2 text-lg font-semibold">Plus a FREE show plate with any 3D gel or 4D pair.</p>
          <ul className="mt-4 space-y-2 text-base">
            <li>
              💷 <strong>{season.percent}% off every product</strong> with code{" "}
              <strong className="rounded-md border border-dashed border-[#ffe9a8] px-2 py-0.5 tracking-wider text-[#ffe9a8]">{liveSale.code}</strong>
            </li>
            <li>
              🎁 <strong>FREE show plate</strong> with your name, with any 3D gel or 4D pair
            </li>
            <li>
              ✨ <strong>FREE surprise gift</strong> in every parcel
            </li>
          </ul>
          <p className="mt-4 inline-block rounded-lg bg-white px-3 py-2 text-sm font-bold text-[#7a0f14]">⏳ Don&apos;t miss out: ends midnight on {ends}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/design" className="btn btn-gold">
              Design my plates <span aria-hidden>→</span>
            </Link>
            <Link href="/live" className="text-sm font-semibold underline">
              How it works
            </Link>
          </div>
        </div>
        <Plates />
      </div>
    </section>
  );
}

function Plates() {
  return (
    <div className="rounded-2xl bg-white p-5 text-ink" aria-hidden>
      <PlatePreview config={{ ...defaultConfig, reg: "AB12 CDE", style: "4d-5mm" }} side="rear" className="w-full drop-shadow-lg" />
      <p className="my-3 text-center font-display text-2xl font-bold">+ FREE</p>
      <PlatePreview config={{ ...defaultConfig, type: "show", reg: "YOUR NAME", style: "standard" }} side="front" className="w-full drop-shadow-lg" />
    </div>
  );
}
