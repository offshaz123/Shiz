import { currentSeason } from "@/lib/seasonal";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { isLiveSaleOn, liveSale } from "@/lib/site";

// The page for TikTok Live viewers (link in bio): what the sale gives and how
// to claim it. Only there while the sale is on (lib/site liveSale).

export const metadata: Metadata = {
  title: "TikTok Live Sale: Free Show Plate With Any Pair",
  description: "Buy a 3D gel or 4D pair of plates and claim a FREE show plate with any name on it, plus money off with our sale code and a free surprise gift.",
  alternates: { canonical: "/live" },
};

// Checked on each visit, so the page goes when the sale ends.
export const dynamic = "force-dynamic";

const steps = [
  { n: 1, title: "Design your pair", text: "Type your registration, pick your style (3D Gel, 4D, standard) and add it to your basket." },
  { n: 2, title: "Claim your free plate", text: "In your basket, type any name or text and press “Claim my free plate”." },
  { n: 3, title: "Use the code", text: `At checkout, tap the code for ${currentSeason().percent}% off. A free surprise gift goes in every parcel too.` },
];

export default function LivePage() {
  if (!liveSale || !isLiveSaleOn()) notFound();
  const ends = new Date(liveSale.ends).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/London" });
  return (
    <>
      <PageHero eyebrow={`📺 ${liveSale.name}`} title="Buy a 3D or 4D pair, get a FREE show plate">
        Any name, any text, for your room, garage or as a gift. Plus {currentSeason().percent}% off and a free surprise gift.
      </PageHero>
      <div className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <ul className="grid gap-3 sm:grid-cols-3">
          {[
            ["🎁", "FREE show plate", "with any 3D or 4D pair"],
            ["💷", `${currentSeason().percent}% OFF`, `with code ${liveSale.code}`],
            ["✨", "FREE surprise gift", "in every parcel"],
          ].map(([icon, title, sub]) => (
            <li key={title} className="rounded-2xl border-2 border-gold bg-[#fdf8e7] p-5 text-center">
              <p className="text-3xl" aria-hidden>
                {icon}
              </p>
              <p className="mt-2 font-display text-2xl font-bold uppercase">{title}</p>
              <p className="text-sm text-muted">{sub}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <Link href="/design" className="btn btn-gold px-8 py-4 text-lg">
            Design my plates
          </Link>
          <p className="mt-3 text-sm text-muted">Offer ends {ends}. One free show plate per order.</p>
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">How to claim it</h2>
        <ol className="mt-4 grid gap-3">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
              <span className="gold-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold">{s.n}</span>
              <span>
                <strong className="block">{s.title}</strong>
                <span className="text-sm text-muted">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-xs text-muted">
          The free show plate is one standard printed plate (white or yellow) with up to 12 characters. Show plates are for display and are not road
          legal. The {currentSeason().percent}% code works on any order. One free show plate per order, with any 3D gel or 4D pair (not standard printed plates), while the offer runs.
        </p>
      </div>
    </>
  );
}
