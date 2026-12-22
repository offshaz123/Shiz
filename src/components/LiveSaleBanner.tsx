import Link from "next/link";
import { PlatePreview } from "./PlatePreview";
import { defaultConfig } from "@/lib/plates";
import { isLiveSaleOn, liveSale } from "@/lib/site";

// The TikTok Live sale on the homepage (lib/site liveSale): only while it's on.
export function LiveSaleBanner() {
  if (!liveSale || !isLiveSaleOn()) return null;
  return (
    <section className="border-b border-line bg-[#fdf8e7] py-10 sm:py-14">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold">📺 {liveSale.name}</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Buy a 3D or 4D pair, get a FREE show plate</h2>
          <p className="mt-3 text-muted">Put any name or text on it, for your room, garage or as a gift. Claim it in your basket or at checkout.</p>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li>
              🎁 <strong>FREE show plate</strong> with any 3D or 4D pair
            </li>
            <li>
              💷 <strong>10% OFF</strong> with code <strong>{liveSale.code}</strong>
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
        <div className="rounded-2xl bg-white p-5" aria-hidden>
          <PlatePreview config={{ ...defaultConfig, reg: "AB12 CDE", style: "4d-5mm" }} side="rear" className="w-full drop-shadow-lg" />
          <p className="my-3 text-center font-display text-2xl font-bold">+ FREE</p>
          <PlatePreview config={{ ...defaultConfig, type: "show", reg: "YOUR NAME", style: "standard" }} side="front" className="w-full drop-shadow-lg" />
        </div>
      </div>
    </section>
  );
}
