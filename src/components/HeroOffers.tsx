import { OfferTicker } from "./OfferTicker";
import { isLiveSaleOn, liveSale } from "@/lib/site";
import { currentSeason } from "@/lib/seasonal";

// The offers around the homepage plate: chat-style messages popping up on
// the left, "You're getting" on the right (big screens), and one line that
// swaps between them on phones.
function offers() {
  const sale = Boolean(liveSale && isLiveSaleOn());
  const code = currentSeason().code;
  const ends = liveSale ? new Date(liveSale.ends).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Europe/London" }) : "";
  const messages = [
    sale && `📺 ${liveSale!.name} is ON`,
    sale && "🎁 FREE show plate with any pair",
    `💷 10% OFF with ${code}`,
    "🎉 Free surprise gift in every order",
    "🚚 Free delivery from £39.99",
  ].filter(Boolean) as string[];
  const getting = [
    sale && "FREE show plate with your name",
    `10% off with ${code}`,
    "A free surprise gift",
    "Free tracked delivery from £39.99",
    "Same day dispatch before 2pm",
  ].filter(Boolean) as string[];
  return { messages, getting, urgency: sale ? `⏳ Don't miss out: ends ${ends}` : "⏳ Don't miss out" };
}

export function HeroOffersSide() {
  const { messages, getting, urgency } = offers();
  return (
    <>
      <ul aria-label="Offers" className="pointer-events-none absolute left-6 top-1/2 hidden w-64 -translate-y-1/2 space-y-3 xl:block 2xl:left-16">
        {messages.map((m, i) => (
          <li
            key={m}
            className="hero-bubble w-fit max-w-full rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-left text-sm font-semibold text-ink shadow-lg shadow-black/30"
            style={{ animationDelay: `${0.6 + i * 0.9}s` }}
          >
            {m}
          </li>
        ))}
      </ul>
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
