"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Slide = {
  src: string;
  alt: string;
  caption: string;
  contain?: boolean;
};

// Workshop photos, one at a time: swipe, use the arrows or dots, or let it
// move on by itself every few seconds (it pauses while you hover).
export function WorkshopSlideshow({
  slides,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 768px) 460px, 100vw",
  label = "Photos from our workshop",
  captions = true,
}: {
  slides: Slide[];
  aspect?: string;
  sizes?: string;
  label?: string;
  captions?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (n: number) => {
    const el = track.current;
    if (!el) return;
    const next = (n + slides.length) % slides.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (
      paused ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const t = setInterval(() => go(i + 1), 4000);
    return () => clearInterval(t);
  });

  const arrow =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-ink shadow-md hover:bg-white";
  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div
        ref={track}
        onScroll={(e) =>
          setI(
            Math.round(
              e.currentTarget.scrollLeft / e.currentTarget.clientWidth,
            ),
          )
        }
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl border border-line shadow-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-roledescription="carousel"
        aria-label={label}
      >
        {slides.map((s, n) => (
          <figure
            key={s.src}
            className="relative w-full shrink-0 snap-center"
            aria-roledescription="slide"
            aria-label={`${n + 1} of ${slides.length}`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              width={900}
              height={1125}
              sizes={sizes}
              className={`${aspect} w-full ${s.contain ? "bg-[#1a1a1a] object-contain" : "object-cover"}`}
              priority={n === 0 && aspect === "aspect-[4/5]"}
            />
            {captions && (
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
                {s.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => go(i - 1)}
            className={`${arrow} left-3`}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => go(i + 1)}
            className={`${arrow} right-3`}
          >
            ›
          </button>
          <div className="mt-3 flex justify-center gap-1.5">
            {slides.map((s, n) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show photo ${n + 1}`}
                aria-current={i === n}
                onClick={() => go(n)}
                className={`h-2 rounded-full transition-all ${i === n ? "w-6 bg-[#b8901f]" : "w-2 bg-[#d9d2c0]"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
