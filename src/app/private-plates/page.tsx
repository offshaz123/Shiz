import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PlatePreview } from "@/components/PlatePreview";
import { listPublicListings } from "@/lib/reg-listings";
import { defaultConfig, money } from "@/lib/plates";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Private Number Plates for Sale",
  description: "Private registrations for sale through PlatedUp. Enquire on WhatsApp, then design your plates for it in our builder.",
  alternates: { canonical: "/private-plates" },
};

// Re-read the listings every few minutes (and straight away after an admin change).
export const revalidate = 300;

export default async function PrivatePlatesPage() {
  const plates = await listPublicListings();
  const ask = (reg: string, price: number) =>
    `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi PlatedUp, I'm interested in the private plate ${reg} (${money(price)}).`)}`;
  return (
    <>
      <PageHero eyebrow="Private plates" title="Private Plates for Sale">
        Registrations for sale through PlatedUp. Ask us about any of them on WhatsApp, then design the plates to go with it.
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        {plates.length === 0 ? (
          <div className="rounded-3xl border border-line bg-surface p-8 text-center">
            <h2 className="font-display text-2xl font-bold">New plates coming soon</h2>
            <p className="mt-2 text-muted">Got a private registration to sell? Get a free valuation and we&apos;ll list it here.</p>
            <Link href="/sell-plate" className="btn btn-dark mt-5">
              Sell or value my plate
            </Link>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {plates.map((p) => (
              <li key={p.id} className="rounded-3xl border border-line bg-white p-5 text-center shadow-sm">
                <PlatePreview config={{ ...defaultConfig, reg: p.reg }} side="rear" className="w-full drop-shadow-md" />
                <p className="mt-4 font-display text-3xl font-bold">{money(p.price)}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a href={ask(p.reg, p.price)} className="btn btn-dark text-sm">
                    Enquire
                  </a>
                  <Link href={`/design?reg=${encodeURIComponent(p.reg)}`} className="btn btn-white text-sm">
                    Design plates
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
        {plates.length > 0 && (
          <p className="mt-8 text-center text-sm text-muted">
            Want to sell yours? <Link href="/sell-plate" className="font-semibold text-ink underline">Get a free valuation</Link>.
          </p>
        )}
      </div>
    </>
  );
}
