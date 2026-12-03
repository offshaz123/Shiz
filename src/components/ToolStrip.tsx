/**
 * The platforms the work actually runs on, moving past.
 *
 * Every name here is something this agency genuinely uses day to day.
 * That matters more than it sounds: a strip of logos is read as proof,
 * and a strip padded out with tools nobody has opened is the same
 * thing as a fake client logo wall. If a tool stops being used it
 * comes off this list.
 *
 * No logos, for two reasons that happen to agree. Other companies'
 * marks are theirs, and using them can imply a partnership or an
 * endorsement that does not exist — Google and Meta both have rules
 * about it. And a row of wordmarks in our own typeface looks more
 * deliberate than a row of mismatched PNGs at different weights.
 *
 * The movement is one CSS animation on a doubled track, which the
 * compositor handles on its own thread: no JavaScript, no layout, and
 * nothing for the main thread to do while somebody scrolls past it.
 * It pauses on hover so a name can be read, and holds still entirely
 * for anybody who has asked for less motion.
 */

const TOOLS = [
  "Meta Ads Manager",
  "Google Ads",
  "Google Business Profile",
  "Google Analytics 4",
  "Google Search Console",
  "Meta Pixel",
  "WhatsApp Business",
  "Zadarma",
  "Hostinger",
  "Next.js",
  "Companies House",
  "PageSpeed Insights",
];

export function ToolStrip() {
  return (
    <section className="border-t border-border bg-surface/40 py-10">
      <p className="px-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
        What the work runs on
      </p>

      {/* The mask fades both ends, so names enter and leave rather than
          appearing and vanishing at a hard edge. */}
      <div
        className="marquee mt-6"
        // Both properties: the unprefixed one is standard, the WebKit
        // one is what Safari still reads.
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        {/* The track is rendered twice and shifted by exactly half its
            width, which is what makes the loop seamless. The copy is
            hidden from screen readers so the list is not read out
            twice. */}
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="flex shrink-0 items-center gap-10 pr-10"
            >
              {TOOLS.map((tool) => (
                <li
                  key={tool}
                  className="whitespace-nowrap text-sm font-semibold tracking-tight text-muted"
                >
                  {tool}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
