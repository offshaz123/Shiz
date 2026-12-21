import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SellForm } from "@/components/SellForm";

export const metadata: Metadata = {
  title: "Sell or Value Your Private Number Plate",
  description:
    "Get a free valuation for your private registration and sell it through PlatedUp. Type your reg, we value it and list it for you. No obligation.",
  alternates: { canonical: "/sell-plate" },
};

const steps = [
  { title: "Type your reg", text: "Tell us the registration and whether it's on a vehicle or a retention certificate." },
  { title: "Free valuation", text: "We look at it and email you a valuation, usually within one working day." },
  { title: "We list it", text: "Happy with the price? We put it on our private plates page and deal with buyers for you." },
];

export default function SellPlatePage() {
  return (
    <>
      <PageHero eyebrow="Sell & value" title="Sell Your Private Plate">
        Got a private registration you don&apos;t use? Get a free valuation and we&apos;ll list it for sale on PlatedUp.
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <ol className="grid gap-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-3xl border border-line bg-surface p-5">
                <span className="gold-bg flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-xl font-bold">{i + 1}</span>
                <div>
                  <h2 className="font-display text-xl font-bold">{s.title}</h2>
                  <p className="mt-1 text-sm text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">
            Looking to buy instead? See the <Link href="/private-plates" className="font-semibold text-ink underline">private plates for sale</Link>.
            The transfer itself is done through the DVLA, and we help you with each step.
          </p>
        </div>
        <SellForm />
      </div>
    </>
  );
}
