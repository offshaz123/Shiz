import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PlatePreview } from "@/components/PlatePreview";
import { RegFinder } from "@/components/RegFinder";
import { SellForm } from "@/components/SellForm";
import { getCurrentUser } from "@/lib/auth";
import { listPublicListings } from "@/lib/reg-listings";
import { defaultConfig, money } from "@/lib/plates";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Private Number Plates: Buy, Sell & Value",
  description:
    "Private registrations for sale through PlatedUp, and a free way to value and sell your own plate at your own price. Enquire on WhatsApp, then design your plates in our builder.",
  alternates: { canonical: "/private-plates" },
};

const steps = [
  { title: "Type your reg", text: "See its estimated value straight away, worked out from its length and style." },
  { title: "Set your price", text: "Make a free account and choose your price. Your plate goes on this page straight away." },
  { title: "We find the buyer", text: "Buyers contact us, and we get in touch with you. Change your price or take it down any time in your account." },
];

// Buying and selling private plates, on one page: the plates for sale at the
// top, and the sell & value form underneath (the old /sell-plate address comes here).
export default async function PrivatePlatesPage(props: PageProps<"/private-plates">) {
  const [plates, user, { reg }] = await Promise.all([listPublicListings(), getCurrentUser(), props.searchParams]);
  const ask = (r: string, price: number) =>
    `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi PlatedUp, I'm interested in the private plate ${r} (${money(price)}).`)}`;
  return (
    <>
      <PageHero eyebrow="Private plates" title="Buy, Sell & Value Private Plates">
        Find your new registration, browse plates for sale, or value and sell your own.{" "}
        <a href="#sell" className="font-semibold underline">
          Sell or value my plate ↓
        </a>
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        {/* Find your new reg: customers ask for any registration here and we
            send the price, buy it for them and make the plates. */}
        <section id="find" className="mb-14 grid scroll-mt-32 gap-8 rounded-3xl border-2 border-[#d9c37a] bg-[#fdf8e7] p-5 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">Find your new reg</span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Want a private reg? Tell us what you&apos;re after</h2>
            <p className="mt-3 text-muted">
              Your name, initials, a word or a lucky number. Type it in and we&apos;ll find it, or the closest match, and send you the price.
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>✓ We check it and get back to you, usually the same working day</li>
              <li>✓ We handle the buying and the paperwork for you</li>
              <li>✓ Then we make your plates for it in our London workshop</li>
            </ul>
          </div>
          <RegFinder />
        </section>

        <h2 className="mb-4 font-display text-3xl font-bold">Plates for sale</h2>
        {plates.length === 0 ? (
          <div className="rounded-3xl border border-line bg-surface p-8 text-center">
            <h3 className="font-display text-2xl font-bold">New plates coming soon</h3>
            <p className="mt-2 text-muted">Got a private registration to sell? List it below for free at your own price.</p>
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

        <section id="sell" className="mt-16 scroll-mt-32">
          <h2 className="font-display text-3xl font-bold">Sell or value your plate</h2>
          <p className="mt-2 text-muted">
            Got a private registration you don&apos;t use? See what it could be worth and list it here for free.
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <ol className="grid gap-4">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4 rounded-3xl border border-line bg-surface p-5">
                    <span className="gold-bg flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-xl font-bold">{i + 1}</span>
                    <div>
                      <h3 className="font-display text-xl font-bold">{s.title}</h3>
                      <p className="mt-1 text-sm text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-muted">The transfer itself is done through the DVLA, and we help you with each step.</p>
            </div>
            <SellForm loggedIn={Boolean(user)} initialReg={typeof reg === "string" ? reg : ""} />
          </div>
        </section>
      </div>
    </>
  );
}
