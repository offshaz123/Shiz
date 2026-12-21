import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PlatePreview } from "@/components/PlatePreview";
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
        Registrations for sale through PlatedUp, and a free way to value and sell your own.{" "}
        <a href="#sell" className="font-semibold underline">
          Sell or value my plate ↓
        </a>
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        {/* New registrations come straight from the DVLA. Linked through GOV.UK:
            DVLA's own site asks for written consent before other sites link to it. We don't sell those,
            but we help with buying and assigning one, then make the plates. */}
        <section className="mb-12 grid gap-5 rounded-3xl border-2 border-[#d9c37a] bg-[#fdf8e7] p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">New registrations</span>
            <h2 className="mt-3 font-display text-3xl font-bold">Looking for a brand new reg from the DVLA?</h2>
            <p className="mt-2 text-muted">
              Registrations nobody has owned before are sold by the DVLA itself. Find them through the official
              GOV.UK page and buy straight from the DVLA. You don&apos;t need to buy it through us.
            </p>
            <p className="mt-2 text-muted">
              Not sure how it works? We&apos;ll help you for free: picking one, buying it, putting it on your car, and then we
              make your plates.
            </p>
          </div>
          <div className="grid gap-3">
            <a
              href="https://www.gov.uk/buy-a-personalised-registration-number"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark h-14 rounded-xl text-base"
            >
              Find DVLA registrations ↗
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi PlatedUp, can you help me buy a registration from the DVLA?")}`}
              className="btn btn-white h-14 rounded-xl text-base"
            >
              Help me with it on WhatsApp
            </a>
            <p className="text-center text-xs text-muted">Opens the official GOV.UK page. PlatedUp is not part of the DVLA.</p>
          </div>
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
