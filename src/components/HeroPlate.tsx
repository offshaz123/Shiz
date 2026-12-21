"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PlatePreview } from "./PlatePreview";
import { type PlateConfig, defaultConfig, styles } from "@/lib/plates";

// The homepage's "live" plate: it types a registration, holds it, then
// clears and types the next one in a different style, flag or plate colour.
const demos: Partial<PlateConfig>[] = [
  { reg: "PL24 TED", style: "4d-5mm", badge: "uk" },
  { reg: "G0 LDY", style: "7mm-gel", border: "black" },
  { reg: "EV24 VLT", style: "4d-3mm", badge: "green" },
  { reg: "K1 NGS", style: "3d-gel", badge: "eng" },
  { reg: "AB12 CDE", style: "standard" },
  { reg: "MA55 SON", style: "5mm-gel", badge: "uk" },
];

export function HeroPlate() {
  const [n, setN] = useState(0);
  const [chars, setChars] = useState(demos[0].reg!.length);
  const [phase, setPhase] = useState<"typing" | "hold" | "clearing">("hold");
  const demo = demos[n];
  const reg = demo.reg!;

  useEffect(() => {
    // Respect "reduce motion": just switch plates every few seconds.
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(
      () => {
        if (still) return setN((i) => (i + 1) % demos.length);
        if (phase === "hold") setPhase("clearing");
        else if (phase === "clearing") {
          if (chars > 0) setChars((c) => c - 1);
          else {
            setN((i) => (i + 1) % demos.length);
            setPhase("typing");
          }
        } else if (chars < reg.length) setChars((c) => c + 1);
        else setPhase("hold");
      },
      still ? 3000 : phase === "hold" ? 2600 : phase === "clearing" ? 45 : 120,
    );
    return () => clearTimeout(t);
  }, [phase, chars, reg, n]);

  const style = styles.find((s) => s.id === demo.style);
  const config: PlateConfig = { ...defaultConfig, ...demo, reg: reg.slice(0, chars) || " " };
  return (
    <Link href={`/design?reg=${encodeURIComponent(reg)}&style=${demo.style}`} className="group mx-auto block max-w-md" aria-label={`Design ${reg} plates`}>
      <div className="relative">
        <PlatePreview config={config} side="rear" className="w-full drop-shadow-[0_12px_30px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-[1.02]" />
        {phase === "typing" && (
          <span aria-hidden className="absolute right-3 top-1/2 h-1/2 w-[3px] -translate-y-1/2 animate-pulse rounded bg-black/70" />
        )}
      </div>
      <p className="mt-2 text-sm font-semibold text-white/80">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#3ddc84]" aria-hidden />
          Live preview
        </span>{" "}
        · {style?.name ?? ""}
      </p>
    </Link>
  );
}
