"use client";

import { useSearchParams } from "next/navigation";
import { Builder } from "./Builder";
import { showFonts, type ShowFontId } from "@/lib/show-fonts";
import {
  type PlateConfig,
  badges,
  borders,
  cleanShowText,
  fixings,
  formatReg,
  isValidReg,
  materials,
  sizes,
  styles,
  whichPlates,
} from "@/lib/plates";

// The builder, started from a link such as /design?reg=AB12CDE&style=4d
// (or /design?type=show to start on a show plate). A saved design
// (SaveDesign) also carries which, material, badge, border and fixing.
// Read in the browser so the page itself can be cached and load instantly.
export function DesignFromLink() {
  const params = useSearchParams();
  const text = params.get("reg") ?? "";
  // Only values the builder knows are used; anything else is ignored.
  const pick = <K extends keyof PlateConfig>(key: K, list: { id: string }[]) => {
    const v = params.get(key);
    return list.some((x) => x.id === v) ? { [key]: v as PlateConfig[K] } : {};
  };
  // The builder always starts on a road-legal plate (most people are buying
  // for their car). Only a link that asks for a show plate (type=show, e.g.
  // the homepage's show plate buttons or a saved show design) starts on one.
  // Text that isn't a registration stays road legal and they're told why.
  const show = params.get("type") === "show";
  const legal = show || !text || isValidReg(text);
  return (
    <Builder
      showPlateNotice={!legal}
      // Opened with no link: bring back the design they were making last time.
      restore={[...params.keys()].every((k) => !["reg", "type", "style", "size", "which", "font"].includes(k))}
      initial={{
        type: show ? "show" : "legal",
        reg: show ? cleanShowText(text).trim() : isValidReg(text) ? formatReg(text) : text.toUpperCase().slice(0, 9),
        // A show plate starts as one plate unless the link says otherwise.
        ...(show ? { which: "rear" as const } : {}),
        ...pick("style", styles),
        ...pick("size", sizes),
        ...pick("which", whichPlates),
        ...pick("material", materials),
        ...pick("badge", badges),
        ...pick("border", borders),
        ...pick("fixing", fixings),
        // Show plates only: the font (/design?type=show&font=arial-black).
        ...(show && showFonts.some((f) => f.id === params.get("font") && f.id !== "plate") ? { font: params.get("font") as ShowFontId } : {}),
      }}
    />
  );
}
