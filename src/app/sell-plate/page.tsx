import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SellForm } from "@/components/SellForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Sell or Value Your Private Number Plate",
  description:
    "See what your private registration could be worth and list it for sale on PlatedUp for free, at your own price. Change it any time.",
  alternates: { canonical: "/sell-plate" },
};

const steps = [
  { title: "Type your reg", text: "See its estimated value straight away, worked out from its length and style." },
  { title: "Set your price", text: "Make a free account and choose your price. Your plate goes on our Private Plates page straight away." },
  { title: "We find the buyer", text: "Buyers contact us, and we get in touch with you. Change your price or take it down any time in your account." },
];

export default async function SellPlatePage(props: PageProps<"/sell-plate">) {
  const user = await getCurrentUser();
  const { reg } = await props.searchParams;
  return (
    <>
      <PageHero eyebrow="Sell & value" title="Sell Your Private Plate">
        Got a private registration you don&apos;t use? See what it could be worth and list it for sale on PlatedUp for free.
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
        <SellForm loggedIn={Boolean(user)} initialReg={typeof reg === "string" ? reg : ""} />
      </div>
    </>
  );
}
