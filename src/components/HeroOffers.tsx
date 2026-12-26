import { OfferTicker } from "./OfferTicker";
import { isLiveSaleOn, liveSale, offerEnds } from "@/lib/site";
import { currentSeason } from "@/lib/seasonal";

// The offers on the homepage: "You're getting" on the right (big screens),
// and one line that swaps between the offers on phones.
function offers() {
  const sale = Boolean(liveSale && isLiveSaleOn());
  const code = currentSeason().code;
  const until = offerEnds();
  // A sale that ends at midnight ends on the day before.
  const ends = until ? new Date(until - 60_000).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Europe/London" }) : "";
  const messages = [
    sale && `${currentSeason().name === "Boxing Day" ? "🎁" : "📺"} ${liveSale!.name} is ON`,
    sale && "🎁 FREE show plate with any 3D/4D pair",
    `💷 ${currentSeason().percent}% OFF ${currentSeason().name === "Boxing Day" ? "everything " : ""}with ${code}`,
    "🎉 Free surprise gift in every order",
    "🚚 Free delivery from £39.99",
  ].filter(Boolean) as string[];
  const getting = [
    sale && "FREE show plate with your name",
    `${currentSeason().percent}% off ${currentSeason().name === "Boxing Day" ? "everything " : ""}with ${code}`,
    "A free surprise gift",
    "Free tracked delivery from £39.99",
    "Same day dispatch before 2pm",
  ].filter(Boolean) as string[];
  return { messages, getting, urgency: sale ? `⏳ Don't miss out: ends ${ends}` : "⏳ Don't miss out" };
}

export function HeroOffersSide() {
  const { getting, urgency } = offers();
  return (
    <>
      <div
        className="hero-bubble absolute right-6 top-1/2 hidden w-64 -translate-y-1/2 rounded-2xl border border-white/25 bg-black/45 p-5 text-left backdrop-blur xl:block 2xl:right-16"
        style={{ animationDelay: "1.2s" }}
      >
        <p className="font-display text-xl font-bold text-[#f6e6ae]">You&apos;re getting:</p>
        <ul className="mt-3 space-y-2 text-sm">
          {getting.map((g) => (
            <li key={g} className="flex gap-2">
              <span className="text-[#3ddc84]" aria-hidden>
                ✓
              </span>
              {g}
            </li>
          ))}
        </ul>
        <p className="mt-4 animate-pulse rounded-lg bg-[#b42318] px-3 py-2 text-center text-sm font-bold">{urgency}</p>
      </div>
    </>
  );
}

// Phones and smaller screens: the messages take turns in one bubble.
export function HeroOffersTicker() {
  const { messages, urgency } = offers();
  return <OfferTicker items={[...messages, urgency]} />;
}
