"use client";

import { useEffect, useRef } from "react";

/**
 * Rises its children into place when they reach the screen.
 *
 * TheFXSoft's page feels alive the whole way down because every section
 * arrives rather than already being there. Ours appeared fully formed, which
 * on a long page reads as a static document.
 *
 * WHY THIS IS BUILT THE WAY ROUND IT IS
 *
 * The first version hid every section in CSS and waited for JavaScript to
 * reveal it. That is the usual way to write this and it is the wrong way
 * round: it makes an animation load-bearing for whether words appear at all.
 * On the real homepage it failed — measured in a real browser, eight of the
 * twelve sections never became visible, even after scrolling the whole way
 * down, and which eight changed from load to load. What a visitor saw was
 * several thousand pixels of empty background where the page should have
 * been, which is exactly what it was reported as: "why is there so much
 * space on the homepage?"
 *
 * So the hidden state now lives behind a class that only JavaScript ever
 * adds, and three separate things have to go wrong at once to lose a word:
 *
 *  - Nothing is hidden until JavaScript is running and has decided to hide
 *    it. No JavaScript, no CSS, a crashed bundle: the page is simply there.
 *  - Only what starts below the fold is ever hidden. Anything on screen at
 *    load is left alone, so the top of the page can never flash empty.
 *  - Every hidden element carries its own timer that shows it regardless
 *    after five seconds. A dead observer now costs a late animation rather
 *    than a missing section.
 *
 * Once revealed an element stays put — things that fade back out as you
 * scroll up are irritating to read.
 */

/** One observer for every instance rather than one each. */
let observer: IntersectionObserver | null = null;

/**
 * Show it, whatever the reason.
 *
 * Removing the armed class is what makes it visible, so the hidden state can
 * never win a specificity argument with the visible one — there is only one
 * state and it is "not hidden". `is-in` is kept because the staggered
 * children hang their delays off it.
 */
function reveal(el: Element) {
  el.classList.remove("reveal-armed");
  el.classList.add("is-in");
  observer?.unobserve(el);
}

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") return null;

  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target);
      }
    },
    // Fires a little before the element's top edge arrives, so the movement
    // finishes about when it is comfortably in view rather than starting late.
    { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
  );

  return observer;
}

/**
 * How long an element may stay hidden before it gives up and shows itself.
 *
 * Long enough that it never cuts short an animation that was going to play,
 * short enough that nobody reads it as a broken page.
 */
const GIVE_UP_AFTER = 5000;

export function Reveal({
  children,
  delay = 0,
  variant = "rise",
  className = "",
}: {
  children: React.ReactNode;
  /** Seconds. For staggering siblings. */
  delay?: number;
  /**
   * How it arrives. Alternating these down a page is what stops the whole
   * thing reading as one effect repeated twelve times.
   *
   * "rise"  — the default, up from below.
   * "soft"  — settles in without moving, for full-width bands where a rise
   *           makes the entire screen shift.
   * "lift"  — further and slower, for a section that earns the emphasis.
   */
  variant?: "rise" | "soft" | "lift";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Somebody who has asked their device for less movement gets none, and
    // the element is already visible, so there is nothing to do.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = getObserver();
    if (!io) return;

    // Already on screen: leave it alone. There is no arrival to animate for
    // something the visitor is looking at, and hiding it first is how the
    // top of a page ends up blank for a moment on every single load.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.classList.add("reveal-armed");
    io.observe(el);

    const failsafe = setTimeout(() => reveal(el), GIVE_UP_AFTER);

    return () => {
      clearTimeout(failsafe);
      io.unobserve(el);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${variant === "rise" ? "" : `reveal-${variant}`} ${className}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
