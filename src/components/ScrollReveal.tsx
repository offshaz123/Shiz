"use client";

import { useEffect } from "react";

// Homepage: each section glides up as it comes into view, and the cards in a
// grid follow one after another. Nothing is hidden until this has loaded, so
// the page still reads fine without it, and it is off for reduced motion.
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const blocks = [...document.querySelectorAll<HTMLElement>("section > div")].filter((d) => !d.closest("[data-hero]") && !d.parentElement?.closest("section section"));
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("reveal-in");
          seen.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    for (const b of blocks) {
      // Anything already on screen stays as it is: only what's below glides in.
      if (b.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
      b.classList.add("reveal");
      b.querySelectorAll<HTMLElement>(".grid > *").forEach((card, i) => {
        card.classList.add("reveal-card");
        card.style.transitionDelay = `${Math.min(i, 7) * 70}ms`;
      });
      seen.observe(b);
    }
    return () => seen.disconnect();
  }, []);
  return null;
}
