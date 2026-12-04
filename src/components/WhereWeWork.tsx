import { siteConfig } from "@/lib/site-config";

/**
 * Britain and America, said plainly and shown.
 *
 * The site sold itself as a London agency, and a business in Dallas
 * reading that has no reason to think we would take their call. We do:
 * the outreach already runs on two lists, on two clocks, and the call
 * list has had an American half for months. The website was the last
 * place that had not caught up.
 *
 * The visual is two arcs between the two countries rather than a map.
 * A real map is a heavy image, it is wrong at every breakpoint, and
 * at the size it would be here nobody can tell Dallas from Denver
 * anyway. Two anchored points and a line between them says the one
 * thing that matters — we work on both sides — and it is a few hundred
 * bytes of SVG that scales perfectly.
 *
 * No invented numbers anywhere on it. What each country gets is a
 * description of how we work, which is true and checkable, rather than
 * a client count that would have to be maintained and would be a lie
 * the moment it was not.
 */

const PLACES = [
  {
    flag: "🇬🇧",
    country: "United Kingdom",
    where: "London, and every town with a high street",
    points: [
      "Calls and emails on British hours, never overnight",
      "Google Business Profile and local search, town by town",
      "Meta and Google ads priced in pounds, billed in pounds",
    ],
  },
  {
    flag: "🇺🇸",
    country: "United States",
    where: "Coast to coast, on their clock",
    points: [
      "Everything timed to their working day, not ours",
      "Prices shown in dollars so nobody has to convert",
      "Outreach written to American rules, with a working opt-out",
    ],
  },
];

function Arc() {
  return (
    <svg
      viewBox="0 0 320 120"
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
    >
      <defs>
        <linearGradient id="arc-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--brand-pink, #ec4899)" stopOpacity="0.1" />
          <stop offset="50%" stopColor="var(--brand-pink, #ec4899)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="var(--brand-pink, #ec4899)" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Two arcs, one each way, because the work goes both
          directions — British clients selling to Britain, American
          clients selling to America, run from one place. */}
      <path
        d="M40 78 Q160 8 280 78"
        stroke="url(#arc-line)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M40 78 Q160 118 280 78"
        stroke="url(#arc-line)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="3 6"
        opacity="0.6"
      />

      {/* A pulse travelling the top arc. Pure SVG animation, so it
          costs nothing and stops on its own when the element is not
          rendered. Hidden for anybody who has asked for less motion —
          see the CSS in globals. */}
      <circle r="3.5" fill="var(--brand-pink, #ec4899)" className="arc-pulse">
        <animateMotion dur="4s" repeatCount="indefinite" path="M40 78 Q160 8 280 78" />
      </circle>

      {[40, 280].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="78" r="8" fill="var(--brand-pink, #ec4899)" opacity="0.18" />
          <circle cx={cx} cy="78" r="3.5" fill="var(--brand-pink, #ec4899)" />
        </g>
      ))}
    </svg>
  );
}

export function WhereWeWork() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20 sm:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
            Where we work
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Two countries, one team
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            We work with businesses anywhere in the world. Right now that is mostly the United
            Kingdom and the United States — two markets we know properly, run on their own clocks
            and their own currencies, out of {siteConfig.address.city}.
          </p>
        </div>

        <div className="mx-auto mt-9 h-28 max-w-lg sm:h-32">
          <Arc />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PLACES.map((place) => (
            <div
              key={place.country}
              className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand-pink/45"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden className="text-2xl">
                  {place.flag}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{place.country}</h3>
                  <p className="text-sm text-muted">{place.where}</p>
                </div>
              </div>

              <ul className="mt-5 flex flex-col gap-2.5">
                {place.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                    <span
                      aria-hidden
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-pink"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
