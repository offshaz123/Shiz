"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PlatePreview } from "./PlatePreview";
import { type PlateConfig, SHOW_MAX, cleanShowText, defaultConfig, formatReg, isValidReg } from "@/lib/plates";

// The homepage's "live" plate. On its own it types a registration, holds
// it, then types the next one in a different style or flag. Tap it and it
// becomes YOUR plate: what you type shows on it, and Build Now opens the
// builder with it.
const demos: Partial<PlateConfig>[] = [
  { reg: "PL24 TED", style: "4d-5mm", badge: "uk" },
  { reg: "G0 LDY", style: "7mm-gel", border: "black" },
  { reg: "EV24 VLT", style: "4d-3mm", badge: "green" },
  { reg: "K1 NGS", style: "3d-gel", badge: "eng" },
  { reg: "AB12 CDE", style: "standard" },
  { reg: "MA55 SON", style: "5mm-gel", badge: "uk" },
];

export function HeroPlate() {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [n, setN] = useState(0);
  const [chars, setChars] = useState(demos[0].reg!.length);
  const [phase, setPhase] = useState<"typing" | "hold" | "clearing">("hold");
  const [mine, setMine] = useState<string | null>(null); // null = still animating
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState("");
  const demo = demos[n];
  const reg = demo.reg!;

  useEffect(() => {
    if (mine !== null) return;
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
      still ? 3000 : phase === "hold" ? 2400 : phase === "clearing" ? 45 : 120,
    );
    return () => clearTimeout(t);
  }, [phase, chars, reg, n, mine]);

  const typed = mine ?? "";
  const shown = mine === null ? reg.slice(0, chars) : isValidReg(typed) ? formatReg(typed) : cleanShowText(typed);
  // While typing, your plate keeps the style the animation was showing.
  const config: PlateConfig = { ...defaultConfig, ...demo, reg: shown || " ", type: mine !== null && typed && !isValidReg(typed) ? "show" : "legal" };

  function start() {
    if (mine === null) setMine("");
    input.current?.focus();
  }

  return (
    <form
      className="mx-auto max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        const text = cleanShowText(typed).trim();
        if (!text) {
          setError("Tap the plate and type your registration first");
          start();
          return;
        }
        // The style on the animation is only for show: the customer picks
        // their own in the builder.
        router.push(`/design?reg=${encodeURIComponent(isValidReg(text) ? formatReg(text) : text)}`);
      }}
    >
      <label htmlFor="hero-reg" className="block cursor-text" onClick={start}>
        <span className="sr-only">Type your registration</span>
        <span className={`relative block rounded-xl transition-shadow ${focused ? "ring-4 ring-[#f6e6ae]/70" : ""}`}>
          <PlatePreview config={config} side="rear" className="w-full drop-shadow-[0_12px_30px_rgba(0,0,0,0.55)]" />
          {focused && !typed && (
            <span aria-hidden className="absolute left-1/2 top-1/2 h-1/2 w-[3px] -translate-y-1/2 animate-pulse rounded bg-black/70" />
          )}
          <input
            ref={input}
            id="hero-reg"
            value={typed}
            onChange={(e) => {
              setMine(e.target.value.toUpperCase().slice(0, SHOW_MAX));
              setError("");
            }}
            onFocus={() => {
              setFocused(true);
              if (mine === null) setMine("");
            }}
            onBlur={() => {
              setFocused(false);
              if (!typed) setMine(null);
            }}
            maxLength={SHOW_MAX}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            enterKeyHint="go"
            aria-invalid={!!error}
            className="absolute inset-0 h-full w-full cursor-text opacity-0"
          />
        </span>
      </label>
      <p className="mt-3 text-sm font-semibold text-white/85">
        {mine === null ? (
          <>
            <span className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-[#3ddc84] align-middle" aria-hidden />
            👆 Tap the plate and type your reg
          </>
        ) : typed ? (
          "That's your plate! Press Build Now to choose your style"
        ) : (
          "Type your registration or any name"
        )}
      </p>
      {error && <p className="mx-auto mt-2 max-w-xs rounded-lg bg-white px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
      <button type="submit" className="btn btn-gold mt-4 h-14 w-full rounded-xl text-base">
        Build Now <span aria-hidden>→</span>
      </button>
    </form>
  );
}
