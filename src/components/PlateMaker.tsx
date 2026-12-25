"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { plateLines } from "@/lib/plate-layout";
import { formatReg, isValidReg } from "@/lib/plates";
import { showFonts } from "@/lib/show-fonts";

// Admin → Plate maker: lays a plate out at its real size in millimetres and
// sends it to the printer. Only black is printed (the plate itself is the
// yellow or white), so front and rear print the same.

const SIZES: { id: string; name: string; w: number; h: number }[] = [
  { id: "520x111", name: "520 x 111mm Standard", w: 520, h: 111 },
  { id: "279x203", name: "279 x 203mm Square 4x4 (website size, 11 x 8in)", w: 279, h: 203 },
  { id: "229x178", name: "229 x 178mm Motorbike (website size, 9 x 7in)", w: 229, h: 178 },
  { id: "284x210", name: "284 x 210mm Square (truck / lorry)", w: 284, h: 210 },
  { id: "235x178", name: "235 x 178mm Motorbike", w: 235, h: 178 },
  { id: "639x175", name: "639 x 175mm", w: 639, h: 175 },
  { id: "533x152", name: "533 x 152mm", w: 533, h: 152 },
  { id: "533x125", name: "533 x 125mm", w: 533, h: 125 },
  { id: "520x140", name: "520 x 140mm", w: 520, h: 140 },
  { id: "520x127", name: "520 x 127mm", w: 520, h: 127 },
  { id: "520x120", name: "520 x 120mm", w: 520, h: 120 },
  { id: "330x203", name: "330 x 203mm", w: 330, h: 203 },
  { id: "330x178", name: "330 x 178mm 4x4 / Japanese import", w: 330, h: 178 },
  { id: "313x178", name: "313 x 178mm", w: 313, h: 178 },
  { id: "450x111", name: "450 x 111mm Short", w: 450, h: 111 },
  { id: "390x111", name: "390 x 111mm Short", w: 390, h: 111 },
  { id: "330x111", name: "330 x 111mm Short", w: 330, h: 111 },
  { id: "custom", name: "Custom size", w: 520, h: 111 },
];

// One plate design. Everything is in millimetres.
type Design = {
  reg: string;
  kind: "legal" | "show";
  sizeId: string;
  cw: number;
  ch: number;
  chars: "auto" | "car" | "bike";
  lines: 0 | 1 | 2;
  raiseBy: number;
  shiftTop: number;
  shiftBottom: number;
  lineGapAdj: number;
  mirror: boolean;
  border: boolean;
  borderSize: number;
  borderMargin: number;
  showFont: string;
  bold: boolean;
  italic: boolean;
  flag: boolean;
  flagW: number;
  ident: string;
  textOn: boolean;
  line1: string;
  line2: string;
  line2Pos: "next" | "above";
  h1: number;
  h2: number;
  raise1: number;
  raise2: number;
  logo: string;
  logoH: number;
  logoRaise: number;
  logoPos: "left" | "right" | "both";
  bsau: boolean;
  bsauPrefix: string;
  textX: number;
  bsauX: number;
  bsauRaise: number;
};
const BLANK: Design = {
  reg: "", kind: "legal", sizeId: "520x111", cw: 520, ch: 111, chars: "auto", lines: 0, raiseBy: 0, shiftTop: 0, shiftBottom: 0, lineGapAdj: 0,
  mirror: false, border: false, borderSize: 2, borderMargin: 3, showFont: "plate", bold: true, italic: false, flag: false, flagW: 41, ident: "",
  textOn: true, line1: "PLATEDUP.CO.UK", line2: "RM12 4TN", line2Pos: "next", h1: 5, h2: 3.5, raise1: 3, raise2: 3,
  logo: "", logoH: 10, logoRaise: 2, logoPos: "left", bsau: true, bsauPrefix: "", textX: 0, bsauX: 0, bsauRaise: 3,
};
// The shop's own wording and sizes are remembered for the next plate.
const SHOP_KEYS = ["line1", "line2", "line2Pos", "h1", "h2", "raise1", "raise2", "bsau", "bsauPrefix", "textX", "bsauX", "bsauRaise", "textOn", "borderSize", "borderMargin", "logo", "logoH", "logoRaise", "logoPos"] as const;

type Printer = { gLeft: number; gTop: number; gW: number; gH: number; gFeed: number; gRotate: boolean; hLeft: number; hTop: number };
// The Godex numbers are the ones from the shop's old Printer Setup box.
const PRINTER: Printer = { gLeft: 0, gTop: 0, gW: -10, gH: 0, gFeed: 0, gRotate: false, hLeft: 0, hTop: 0 };

// Fonts for show plates: the plate font first, then the fonts customers can pick on the website.
const SHOW_FONT_NAMES = showFonts.filter((x) => x.id !== "plate").map((x) => x.name);
const KEY = "pu-plate-maker";
const SAVED_KEY = "pu-plate-saved";
const LEGAL = "PlatedUpLegal";
const LEGAL_BIKE = "PlatedUpLegalBike";
const FALLBACK = "'Barlow Condensed', 'Arial Narrow', sans-serif";

export type MakerStart = { reg: string; w: number; h: number; kind: "legal" | "show"; border: boolean; orderRef: string; font: string; customer: string; address: string };

// How big the ink of each character really is in a font. Each character is
// drawn large and its black pixels are measured, because the browser's own
// text measurements are a few percent out, which is too much for a legal plate.
// Results are per 100 units of font size.
type Ink = { l: number; r: number; top: number; adv: number };
const inkCache = new Map<string, Ink>();
function inkOf(font: string, ch: string): Ink | null {
  const key = `${font}|${ch}`;
  const hit = inkCache.get(key);
  if (hit) return hit;
  const SIZE = 600;
  const OX = 300;
  const OY = 900;
  const cv = document.createElement("canvas");
  cv.width = 1500;
  cv.height = 1200;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.font = font.replace("SIZE", `${SIZE}px`);
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#000";
  ctx.fillText(ch, OX, OY);
  const adv = ctx.measureText(ch).width;
  const px = ctx.getImageData(0, 0, cv.width, cv.height).data;
  let minX = cv.width;
  let maxX = -1;
  let minY = cv.height;
  for (let y = 0; y < cv.height; y++)
    for (let x = 0; x < cv.width; x++)
      if (px[(y * cv.width + x) * 4 + 3] > 127) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
      }
  const k = 100 / SIZE;
  const ink: Ink = maxX < 0 ? { l: 0, r: adv * k, top: 0, adv: adv * k } : { l: (OX - minX) * k, r: (maxX + 1 - OX) * k, top: (OY - minY) * k, adv: adv * k };
  inkCache.set(key, ink);
  return ink;
}
function measure(font: string, text: string) {
  const h = inkOf(font, "H");
  if (!h) return null;
  const chars = new Map<string, Ink>();
  for (const ch of new Set([...text, "H"])) {
    const m = inkOf(font, ch);
    if (m) chars.set(ch, m);
  }
  return { cap: h.top || 70, chars };
}

const on = "border-[#b8901f] bg-gold-soft";
const off = "border-line bg-white";

const small = { height: 28, padding: "0 6px", fontSize: 13 } as const;
function Num({ label, value, set, step = 1 }: { label: string; value: number; set: (n: number) => void; step?: number }) {
  return (
    <label className="text-xs">
      <span className="block truncate font-semibold">{label}</span>
      <input type="number" step={step} className="field w-full" style={small} value={value} onChange={(e) => set(Number(e.target.value) || 0)} />
    </label>
  );
}
function Txt({ label, value, set, placeholder, wide }: { label: string; value: string; set: (s: string) => void; placeholder?: string; wide?: boolean }) {
  return (
    <label className={`text-xs ${wide ? "col-span-4" : "col-span-2"}`}>
      <span className="block font-semibold">{label}</span>
      <input className="field w-full" style={small} value={value} placeholder={placeholder} onChange={(e) => set(e.target.value)} />
    </label>
  );
}
function Tick({ label, checked, set, wide }: { label: string; checked: boolean; set: (b: boolean) => void; wide?: boolean }) {
  return (
    <label className={`flex items-center gap-1.5 text-xs font-semibold ${wide ? "col-span-4" : "col-span-2"}`}>
      <input type="checkbox" className="h-4 w-4 shrink-0" checked={checked} onChange={(e) => set(e.target.checked)} /> {label}
    </label>
  );
}
function Seg<T extends string | number>({ label, value, set, options, wide }: { label: string; value: T; set: (v: T) => void; options: readonly (readonly [T, string])[]; wide?: boolean }) {
  return (
    <div className={`text-xs ${wide ? "col-span-4" : "col-span-2"}`}>
      <span className="block font-semibold">{label}</span>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map(([v, name]) => (
          <button key={String(v)} type="button" aria-pressed={value === v} onClick={() => set(v)} className={`h-7 rounded-md border-2 px-1 font-semibold ${value === v ? on : off}`}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-xl border border-line bg-white px-2 pb-2">
      <legend className="px-1 text-sm font-bold">{title}</legend>
      <div className="grid grid-cols-4 items-end gap-x-2 gap-y-1">{children}</div>
    </fieldset>
  );
}
const tool = "inline-flex h-8 items-center gap-1 rounded-lg border border-line bg-white px-3 text-sm font-semibold hover:border-[#b8901f] disabled:opacity-40";

export function PlateMaker({ start, fontName, bikeFontName = null, children, openRecord }: { start: MakerStart; fontName: string | null; bikeFontName?: string | null; children?: React.ReactNode; openRecord?: boolean }) {
  const startSize = SIZES.find((x) => x.w === start.w && x.h === start.h)?.id ?? "custom";
  const [d, setD] = useState<Design>({
    ...BLANK, reg: start.reg, kind: start.kind, border: start.border, sizeId: startSize, cw: start.w, ch: start.h, showFont: start.font || BLANK.showFont,
  });
  const [pr, setPr] = useState<Printer>(PRINTER);
  const [printerPick, setPrinterPick] = useState<"" | "roll" | "sheet">("");
  const [copies, setCopies] = useState(1);
  const [customer, setCustomer] = useState(start.customer);
  const [address, setAddress] = useState(start.address);
  const [docs, setDocs] = useState(false);
  const [testCard, setTestCard] = useState(false);
  const [saved, setSaved] = useState<Record<string, Design>>({});
  const [saveName, setSaveName] = useState("");
  const [carReady, setCarReady] = useState(false);
  const [bikeReady, setBikeReady] = useState(false);
  const [uploaded, setUploaded] = useState(fontName);
  const [uploadedBike, setUploadedBike] = useState(bikeFontName);
  const [msg, setMsg] = useState("");
  const [fontMsg, setFontMsg] = useState("");
  const [mounted, setMounted] = useState(false);
  const loaded = useRef(false);
  const setupBox = useRef<HTMLDialogElement>(null);
  const savedBox = useRef<HTMLDialogElement>(null);
  const recordBox = useRef<HTMLDialogElement>(null);
  const otherBox = useRef<HTMLDialogElement>(null);
  // Printer set-up can be cancelled: the numbers go back to what they were.
  const before = useRef<Printer>(PRINTER);
  const openSetup = () => {
    before.current = pr;
    setupBox.current?.showModal();
  };
  // After a search in the record, the page reloads: open the record again.
  useEffect(() => {
    if (openRecord) recordBox.current?.showModal();
  }, [openRecord]);
  const up = (patch: Partial<Design>) => setD((v) => ({ ...v, ...patch }));
  const upP = (patch: Partial<Printer>) => setPr((v) => ({ ...v, ...patch }));

  // Settings are kept on this computer, like the printer set-up in the old software.
  useEffect(() => {
    try {
      const kept = JSON.parse(localStorage.getItem(KEY) ?? "null") as { shop?: Partial<Design>; printer?: Partial<Printer> } | null;
      /* eslint-disable react-hooks/set-state-in-effect -- reading saved settings after hydration */
      // "Uniplate" was the old software's name on the mark; it is no longer added by default.
      if (kept?.shop?.bsauPrefix === "Uniplate") kept.shop.bsauPrefix = "";
      // Older saves remembered a show plate font; every new plate now starts on the plate font.
      if (kept?.shop) {
        delete kept.shop.showFont;
        delete kept.shop.bold;
        setD((v) => ({ ...v, ...kept.shop }));
      }
      if (kept?.printer) setPr((v) => ({ ...v, ...kept.printer }));
      setSaved(JSON.parse(localStorage.getItem(SAVED_KEY) ?? "{}") as Record<string, Design>);
      setMounted(true);
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {
      setMounted(true);
    }
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      const shop = Object.fromEntries(SHOP_KEYS.map((k) => [k, d[k]]));
      localStorage.setItem(KEY, JSON.stringify({ shop, printer: pr }));
    } catch {}
  }, [d, pr]);

  // The road-legal font files the shop uploaded: one for cars, one for motorbike-size characters.
  useEffect(() => {
    if (!uploaded) return;
    let stop = false;
    fetch("/api/admin/plate-font?kind=car")
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((buf) => new FontFace(LEGAL, buf).load())
      .then((f) => {
        if (stop) return;
        document.fonts.add(f);
        inkCache.clear();
        setCarReady(true);
      })
      .catch(() => {
        setMsg("The road-legal font couldn't be loaded. Refresh the page.");
        setFontMsg("⚠ The font was saved but couldn't be loaded. It may not be a usable font file.");
      });
    return () => {
      stop = true;
    };
  }, [uploaded]);
  useEffect(() => {
    if (!uploadedBike) return;
    let stop = false;
    fetch("/api/admin/plate-font?kind=bike")
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((buf) => new FontFace(LEGAL_BIKE, buf).load())
      .then((f) => {
        if (stop) return;
        document.fonts.add(f);
        inkCache.clear();
        setBikeReady(true);
      })
      .catch(() => setFontMsg("⚠ The motorbike font was saved but couldn't be loaded. It may not be a usable font file."));
    return () => {
      stop = true;
    };
  }, [uploadedBike]);

  const legal = d.kind === "legal";
  const size = SIZES.find((x) => x.id === d.sizeId) ?? SIZES[0];
  const W = d.sizeId === "custom" ? Math.max(50, d.cw) : size.w;
  const H = d.sizeId === "custom" ? Math.max(30, d.ch) : size.h;
  // Square plates (up to 340mm wide) take two lines; long ones take one.
  const lineCount: 1 | 2 = d.lines || (W <= 340 && H >= 150 ? 2 : 1);
  // The legal sizes (Road Vehicles (Display of Registration Marks) Regulations 2001, Schedule 3):
  // cars 79mm tall, 50 wide, 11 apart, 33 between groups, 19 between lines;
  // motorbikes 64 tall, 44 wide, 10 apart, 30 between groups, 13 between lines. 11mm margin all round.
  const CAR = { charH: 79, charW: 50, gap: 11, groupGap: 33, lineGap: 19 };
  const BIKE = { charH: 64, charW: 44, gap: 10, groupGap: 30, lineGap: 13 };
  // The smaller characters are for motorbikes, and for plates too small for car characters (imports).
  const carFits = lineCount === 1 ? H >= CAR.charH + 22 : H >= CAR.charH * 2 + CAR.lineGap + 22 && W >= CAR.charW * 4 + CAR.gap * 3 + 22;
  const bike = d.chars === "bike" || (d.chars === "auto" && !carFits);
  const dims = bike ? BIKE : CAR;
  const text = legal && isValidReg(d.reg) ? formatReg(d.reg) : d.reg.toUpperCase().trim();
  // Motorbike-size characters use the motorbike font when there is one.
  const useBikeFont = bike && bikeReady;
  const fontReady = useBikeFont || carReady;
  // The name of the font file this plate is drawn with, shown on the main screen.
  const fontInUse = useBikeFont ? uploadedBike : uploaded;
  // Show plates use the plate font too, unless another font is picked.
  const showPlateFont = !legal && d.showFont === "plate";
  const family = legal ? (useBikeFont ? LEGAL_BIKE : carReady ? LEGAL : FALLBACK) : showPlateFont ? (carReady ? LEGAL : FALLBACK) : `"${d.showFont.replace(/"/g, "")}", ${FALLBACK}`;
  const weight = legal ? (fontReady ? "400" : "600") : showPlateFont ? (carReady ? "400" : "600") : d.bold ? "700" : "400";
  const slant = !legal && !showPlateFont && d.italic ? "italic" : "normal";
  const left = d.flag ? d.flagW : 0;

  // Each character: where it goes and how big.
  const laid = useMemo(() => {
    const none = { glyphs: [] as { ch: string; x: number; y: number; fs: number; sx: number }[], minX: 0, maxX: 0, minY: 0, maxY: 0, hWidth: 0 };
    if (!mounted || !text) return none;
    const m = measure(`${slant} ${weight} SIZE ${family}`, text);
    if (!m) return none;
    const lines = plateLines(text, lineCount);
    const gapY = dims.lineGap + (legal ? 0 : d.lineGapAdj);
    const capH = dims.charH;
    const totalH = lines.length * capH + (lines.length - 1) * gapY;
    const y0 = (H - totalH) / 2 - (lines.length > 1 ? 2 : 0) - d.raiseBy;
    const areaW = W - left;
    const out = none.glyphs.slice();
    let minX = W;
    let maxX = 0;
    let minY = H;
    let maxY = 0;
    // How wide the font draws an H at the legal height: it should be the legal character width.
    const hInk = m.chars.get("H");
    const hWidth = hInk ? ((hInk.l + hInk.r) * dims.charH) / m.cap : 0;
    lines.forEach((line, li) => {
      const base = y0 + capH + li * (capH + gapY) - (lines.length > 1 ? (li === 0 ? d.shiftTop : d.shiftBottom) : 0);
      if (legal) {
        // Legal layout: fixed character widths (1 and I are narrow), fixed gaps between them.
        const fs = (capH * 100) / m.cap;
        const cells: { ch: string; x: number; w: number }[] = [];
        let x = 0;
        line.split(/\s+/).filter(Boolean).forEach((group, gi) => {
          [...group].forEach((ch, ci) => {
            if (ci > 0) x += dims.gap;
            else if (gi > 0) x += dims.groupGap;
            const g = m.chars.get(ch) ?? { l: 0, r: 50, top: 70, adv: 50 };
            const ink = ((g.l + g.r) * fs) / 100;
            const w = ch === "1" || ch === "I" ? Math.min(dims.charW, ink) : dims.charW;
            cells.push({ ch, x, w });
            x += w;
          });
        });
        const startX = left + (areaW - x) / 2;
        minX = Math.min(minX, startX);
        maxX = Math.max(maxX, startX + x);
        minY = Math.min(minY, base - capH);
        maxY = Math.max(maxY, base);
        for (const c of cells) {
          const g = m.chars.get(c.ch) ?? { l: 0, r: 50, top: 70, adv: 50 };
          const ink = ((g.l + g.r) * fs) / 100;
          // A character is never stretched; it is only narrowed if the font draws it too wide.
          const sx = Math.min(1, c.w / ink);
          out.push({ ch: c.ch, x: startX + c.x + (c.w - ink * sx) / 2 + ((g.l * fs) / 100) * sx, y: base, fs, sx });
        }
      } else {
        // Show plates: the customer's own spacing, as big as fits.
        const adv = [...line].reduce((n, ch) => n + (m.chars.get(ch)?.adv ?? 50), 0) || 1;
        const room = areaW - 22 - (d.border ? (d.borderMargin + d.borderSize) * 2 : 0);
        const fs = Math.min((capH * 100) / m.cap, (room * 100) / adv);
        let x = left + (areaW - (adv * fs) / 100) / 2;
        for (const ch of line) {
          out.push({ ch, x, y: base - (capH - (m.cap * fs) / 100) / 2, fs, sx: 1 });
          x += ((m.chars.get(ch)?.adv ?? 50) * fs) / 100;
        }
      }
    });
    return { glyphs: out, minX, maxX, minY, maxY, hWidth };
    // fontReady is here so the layout is measured again once the font has loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, carReady, text, family, weight, slant, legal, lineCount, bike, W, H, left, d.raiseBy, d.shiftTop, d.shiftBottom, d.lineGapAdj, d.border, d.borderMargin, d.borderSize, fontReady]);

  // What stops a road-legal plate being printed.
  const problems: string[] = [];
  // Things to check that do not stop the print.
  const notes: string[] = [];
  if (legal && text) {
    if (!isValidReg(d.reg)) problems.push(`"${text}" is not a real UK registration.`);
    else if (laid.glyphs.length) {
      if (laid.minX < left + 11 - 0.01 || laid.maxX > W - 11 + 0.01) problems.push("The registration is too wide for this plate size (it needs 11mm clear at each side).");
      if (laid.minY < 11 - 0.01 || laid.maxY > H - 11 + 0.01) problems.push("The registration is too tall for this plate size (it needs 11mm clear top and bottom).");
      if (fontReady && Math.abs(laid.hWidth - dims.charW) > 1.5)
        problems.push(bike
          ? `This font draws characters ${laid.hWidth.toFixed(1)}mm wide at motorbike size; the law needs 44mm. Motorbike-size plates need the motorbike plate font.`
          : `This font draws characters ${laid.hWidth.toFixed(1)}mm wide; the law needs 50mm. It is not the right font for UK plates.`);
    }
    if (d.border && d.borderMargin + d.borderSize > 10) problems.push("The border is too close to the characters. Keep it within 10mm of the edge.");
    if (d.flag && d.flagW > 50) problems.push("The flag space can be 50mm wide at most.");
    if (!d.textOn || !d.line1.trim() || !d.line2.trim()) problems.push("Your name and postcode must be printed at the bottom.");
    if (!d.bsau) problems.push("The BS AU 145e mark must be printed.");
    if (d.mirror) problems.push("A mirrored plate is not road legal.");
    if (!uploaded) problems.push("Upload your road-legal font first (press Other settings).");
    if (!d.bsauPrefix.trim()) notes.push("The law wants the plate maker's name or mark next to BS AU 145e. If your plate blanks have a maker's name, add it in Other settings.");
    if (!customer.trim()) problems.push("Type the customer's name for your records.");
    if (!start.orderRef && !docs) problems.push("Tick that you have seen the customer's ID and proof for the registration.");
  }
  const canPrint = !!text && problems.length === 0 && (!legal || fontReady);

  // Two-line plates that fit on A4 go on the HP; the rest on the plate printer.
  const sheet = (printerPick || (lineCount === 2 || H > 130 ? (W <= 340 ? "sheet" : "roll") : "roll")) === "sheet";
  // The plate is always printed at its true size. The Godex width and height numbers change the
  // page size only (like "custom page sizing" in the old software), never the plate.
  const pw = W;
  const ph = H;
  const rollW = Math.max(20, W + pr.gW);
  const rollH = Math.max(20, H + pr.gH);
  const pageW = sheet ? 297 : pr.gRotate ? rollH + pr.gFeed : rollW;
  const pageH = sheet ? 210 : pr.gRotate ? rollW : rollH + pr.gFeed;
  const tooBigForSheet = sheet && (W > 297 || H > 210);
  const offX = sheet ? (297 - pw) / 2 + pr.hLeft : pr.gLeft;
  const offY = sheet ? (210 - ph) / 2 + pr.hTop : pr.gTop;

  // The small wording sits inside the border when there is one.
  const inside = d.border ? d.borderMargin + d.borderSize + 1.5 : 0;
  const y1 = H - Math.max(d.raise1, inside);
  const y2 = d.line2Pos === "above" ? y1 - d.h1 - 1 : H - Math.max(d.raise2, inside);
  const cx = left + (W - left) / 2 + d.textX;
  const yB = H - Math.max(d.bsauRaise, inside);
  const logoW = d.logoH * 2;

  const plate = (forPrint: boolean, key?: number) => (
    <svg key={key} id={forPrint ? undefined : "print-plate"} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`} width={`${pw}mm`} height={`${ph}mm`} preserveAspectRatio="none" style={forPrint ? { display: "block", position: "absolute", left: `${offX}mm`, top: `${offY}mm` } : { maxWidth: "100%", height: "auto", display: "block" }}>
      {!forPrint && <rect width={W} height={H} rx="7" fill="#fff" stroke="#bbb" strokeWidth="1" />}
      {testCard && forPrint ? (
        <g fill="none" stroke="#000" strokeWidth="0.5">
          <rect x="0.25" y="0.25" width={W - 0.5} height={H - 0.5} />
          <path d={`M${W / 2} 0 V${H} M0 ${H / 2} H${W}`} />
          {Array.from({ length: Math.floor(W / 10) }, (_, i) => (
            <path key={i} d={`M${(i + 1) * 10} 0 v${(i + 1) % 5 === 0 ? 8 : 4}`} />
          ))}
          <text x={W / 2 + 4} y={H / 2 - 4} fill="#000" stroke="none" fontFamily="Arial, sans-serif" fontSize="8">
            Test card for a {W} x {H}mm plate. Marks along the top are 10mm apart: measure 10 of them, they should be 100mm.
          </text>
        </g>
      ) : (
        <g transform={d.mirror ? `translate(${W} 0) scale(-1 1)` : undefined} fill="#000">
          {d.border && (
            <rect x={d.borderMargin + d.borderSize / 2} y={d.borderMargin + d.borderSize / 2} width={W - d.borderMargin * 2 - d.borderSize} height={H - d.borderMargin * 2 - d.borderSize} rx="5" fill="none" stroke="#000" strokeWidth={d.borderSize} />
          )}
          {d.flag && !forPrint && <rect x="3" y="3" width={d.flagW - 3} height={H - 6} rx="4" fill="none" stroke="#999" strokeWidth="0.6" strokeDasharray="3 2" />}
          {d.flag && d.ident && (
            <text x={d.flagW / 2 + 1.5} y={H - 14} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize={Math.min(18, (d.flagW * 0.9) / Math.max(d.ident.length, 2) / 0.62)}>
              {d.ident}
            </text>
          )}
          {laid.glyphs.map((g, i) => (
            <text key={i} transform={`translate(${g.x} ${g.y}) scale(${g.sx} 1)`} fontFamily={family} fontWeight={weight} fontStyle={slant} fontSize={g.fs} style={{ whiteSpace: "pre" }}>
              {g.ch}
            </text>
          ))}
          {d.textOn && d.line2Pos === "next" && (
            <text x={cx} y={y1} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize={d.h1 / 0.716}>
              {d.line1}
              {d.line2 && <tspan dx="3" dy={y2 - y1} fontSize={d.h2 / 0.716}>{d.line2}</tspan>}
            </text>
          )}
          {d.textOn && d.line2Pos === "above" && (
            <>
              <text x={cx} y={y1} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize={d.h1 / 0.716}>{d.line1}</text>
              <text x={cx} y={y2} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize={d.h2 / 0.716}>{d.line2}</text>
            </>
          )}
          {d.logo && d.logoPos !== "right" && <image href={d.logo} x={cx - 75 - logoW} y={H - d.logoRaise - d.logoH} width={logoW} height={d.logoH} preserveAspectRatio="xMidYMid meet" />}
          {d.logo && d.logoPos !== "left" && <image href={d.logo} x={cx + 75} y={H - d.logoRaise - d.logoH} width={logoW} height={d.logoH} preserveAspectRatio="xMidYMid meet" />}
          {legal && d.bsau && (
            <text x={W - 14 + d.bsauX} y={yB} textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="4.6">
              {`${d.bsauPrefix} BS AU 145e`.trim()}
            </text>
          )}
          {!legal && (
            <text x={W - 14 + d.bsauX} y={yB} textAnchor="end" fontFamily="Arial, sans-serif" fontSize="3.5">
              SHOW PLATE · NOT FOR ROAD USE
            </text>
          )}
        </g>
      )}
    </svg>
  );

  const print = async (n: number) => {
    setMsg("");
    setCopies(n);
    await fetch("/api/admin/plate-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reg: text, kind: d.kind, size: `${W} x ${H}mm`, orderRef: start.orderRef, customer, address, docs: docs || !!start.orderRef, copies: n }),
    }).catch(() => {});
    setTimeout(() => window.print(), 150);
  };
  const printTest = () => {
    setTestCard(true);
    setCopies(1);
    setTimeout(() => {
      window.print();
      setTestCard(false);
    }, 150);
  };
  const keepSaved = (next: Record<string, Design>) => {
    setSaved(next);
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-surface p-2">
      <style>{`#print-root { display: none } @media print { @page { size: ${pageW}mm ${pageH}mm; margin: 0 } html, body { margin: 0 !important; padding: 0 !important; background: #fff !important } body > *:not(#print-root) { display: none !important } #print-root { display: block } #print-root .pp { position: relative; width: ${pageW}mm; height: ${pageH - 0.3}mm; overflow: hidden; break-after: page } #print-root .pp:last-child { break-after: auto } }`}</style>
      {mounted &&
        createPortal(
          <div id="print-root">
            {Array.from({ length: copies }, (_, i) => (
              <div className="pp" key={i}>{plate(true)}</div>
            ))}
          </div>,
          document.body,
        )}

      {/* Top bar, like the old software. */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface-2 p-2">
        <Link className={tool} href="/admin">← Admin</Link>
        <strong className="px-1 font-display text-base">Plate maker</strong>
        <button type="button" className={tool} onClick={() => { setD((v) => ({ ...v, reg: "" })); setCustomer(""); setAddress(""); setDocs(false); }}>📄 New plate</button>
        <button type="button" className={tool} onClick={() => savedBox.current?.showModal()}>💾 Saved plates ({Object.keys(saved).length})</button>
        <button type="button" className={`${tool} border-[#b8901f] bg-gold-soft`} onClick={() => print(1)} disabled={!canPrint}>🖨 Print plate</button>
        <button type="button" className={tool} onClick={() => print(2)} disabled={!canPrint}>🖨🖨 Print pair</button>
        <button type="button" className={tool} onClick={openSetup}>🛠 Printer set-up</button>
        <button type="button" className={tool} onClick={() => otherBox.current?.showModal()}>⚙ Other settings</button>
        <button type="button" className={tool} onClick={() => recordBox.current?.showModal()}>🗄 Record</button>
        <div className="ml-auto flex items-center gap-1 text-xs font-semibold">
          Printer:
          {([["roll", "Godex"], ["sheet", "HP (A4)"]] as const).map(([k, name]) => (
            <button key={k} type="button" aria-pressed={sheet === (k === "sheet")} onClick={() => setPrinterPick(k)} className={`h-9 rounded-lg border-2 px-3 ${sheet === (k === "sheet") ? on : off}`}>
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 grid gap-2 md:grid-cols-2 xl:grid-cols-4">
        <Panel title="Registration">
          <label className="col-span-4 text-xs">
            <span className="block font-semibold">{legal ? "Registration no." : "Show plate text"}</span>
            <input className="field w-full text-lg font-bold uppercase tracking-widest" style={{ height: 36, padding: "0 8px" }} value={d.reg} onChange={(e) => up({ reg: e.target.value.toUpperCase() })} maxLength={16} />
          </label>
          <Seg wide label="Type" value={d.kind} set={(kind) => up({ kind })} options={[["legal", "Road legal"], ["show", "Show plate"]] as const} />
          <label className="col-span-4 text-xs">
            <span className="block font-semibold">Plate size</span>
            <select className="field w-full" style={small} value={d.sizeId} onChange={(e) => { up({ sizeId: e.target.value }); setPrinterPick(""); }}>
              {SIZES.map((x) => (
                <option key={x.id} value={x.id}>{x.name}</option>
              ))}
            </select>
          </label>
          {d.sizeId === "custom" && (
            <>
              <div className="col-span-2"><Num label="Width (mm)" value={d.cw} set={(cw) => up({ cw })} step={1} /></div>
              <div className="col-span-2"><Num label="Height (mm)" value={d.ch} set={(ch) => up({ ch })} step={1} /></div>
            </>
          )}
          {legal ? (
            <div className="col-span-4 text-xs">
              {fontInUse && fontReady ? (
                <p className="font-bold text-[#1f7a3d]">✓ Font: {fontInUse.replace(/ \d+$/, "")}{useBikeFont ? " (motorbike)" : ""}</p>
              ) : fontInUse ? (
                <p className="font-semibold text-muted">Loading font: {fontInUse.replace(/ \d+$/, "")}…</p>
              ) : (
                <p className="font-bold text-[#b42318]">✕ No road-legal font uploaded yet</p>
              )}
              <p className="text-muted">Saved on the site until you change it. Spacing is fixed to the legal sizes.</p>
            </div>
          ) : (
            <>
              <label className="col-span-4 text-xs">
                <span className="block font-semibold">Font</span>
                <select
                  className="field w-full"
                  style={small}
                  value={d.showFont === "plate" || SHOW_FONT_NAMES.includes(d.showFont) ? d.showFont : "__other"}
                  onChange={(e) => up({ showFont: e.target.value === "__other" ? "" : e.target.value })}
                >
                  <option value="plate">Plate font (Charles Wright){uploaded ? "" : " - not uploaded yet"}</option>
                  {SHOW_FONT_NAMES.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                  <option value="__other">Other font on this computer…</option>
                </select>
              </label>
              {d.showFont !== "plate" && !SHOW_FONT_NAMES.includes(d.showFont) && (
                <Txt wide label="Type the font's name exactly" value={d.showFont} set={(showFont) => up({ showFont })} placeholder="e.g. Impact" />
              )}
              {d.showFont === "plate" ? (
                <p className={`col-span-4 text-xs font-bold ${carReady ? "text-[#1f7a3d]" : "text-[#b42318]"}`}>
                  {carReady ? `✓ Font: ${(uploaded ?? "").replace(/ \d+$/, "")}` : uploaded ? "Loading the plate font…" : "✕ Plate font not uploaded yet: a look-alike is shown"}
                </p>
              ) : (
                <div className="col-span-4 flex gap-3"><Tick label="Bold" checked={d.bold} set={(bold) => up({ bold })} /><Tick label="Italic" checked={d.italic} set={(italic) => up({ italic })} /></div>
              )}
            </>
          )}
        </Panel>

        <Panel title="Border and flag">
          <Tick wide label="Border" checked={d.border} set={(border) => up({ border })} />
          <Tick wide label="Space for a flag (left side)" checked={d.flag} set={(flag) => up({ flag })} />
          <Txt wide label="Letters under the flag (e.g. UK)" value={d.ident} set={(ident) => up({ ident: ident.toUpperCase().slice(0, 4) })} />
          <Tick wide label="Mirror plate" checked={d.mirror} set={(mirror) => up({ mirror })} />
        </Panel>

        <Panel title="Personalisation (bottom wording)">
          <Tick label="Text" checked={d.textOn} set={(textOn) => up({ textOn })} />
          <Seg label="Line 2 goes" value={d.line2Pos} set={(line2Pos) => up({ line2Pos })} options={[["next", "Next to"], ["above", "Above"]] as const} />
          <Txt label="Line 1" value={d.line1} set={(line1) => up({ line1 })} />
          <Num label="Up ↑ mm" value={d.raise1} set={(raise1) => up({ raise1 })} />
          <Num label="Right → mm" value={d.textX} set={(textX) => up({ textX })} />
          <Txt label="Line 2" value={d.line2} set={(line2) => up({ line2 })} />
          <Num label="Up ↑ mm" value={d.raise2} set={(raise2) => up({ raise2 })} />
          <div />
          <Tick label="Print BSAU" checked={d.bsau} set={(bsau) => up({ bsau })} />
          <Num label="Up ↑ mm" value={d.bsauRaise} set={(bsauRaise) => up({ bsauRaise })} />
          <Num label="Right → mm" value={d.bsauX} set={(bsauX) => up({ bsauX })} />
          <button type="button" className="col-span-4 justify-self-start text-xs font-semibold underline" onClick={() => up({ raise1: 3, raise2: 3, textX: 0, bsauRaise: 3, bsauX: 0, h1: 5, h2: 3.5, line2Pos: "next" })}>
            Put wording back to standard
          </button>
        </Panel>

        <Panel title="Customer record and checks">
          <Txt wide label="Customer name" value={customer} set={setCustomer} />
          <Txt wide label="Address or postcode" value={address} set={setAddress} />
          {start.orderRef ? (
            <p className="col-span-4 text-xs text-muted">For order {start.orderRef}. The documents are kept with the order.</p>
          ) : (
            <Tick wide label="I have seen the customer's ID and proof for this registration" checked={docs} set={setDocs} />
          )}
          <div className="col-span-4 text-xs">
            {!text && <p className="text-muted">Type a plate to start.</p>}
            {!legal && text && <p className="font-semibold">Show plate: not for road use. Ready to print.</p>}
            {legal && text && problems.length === 0 && (
              <p className="font-semibold text-[#1f7a3d]">✓ Road legal layout: {dims.charH}mm characters, {dims.gap}mm apart, {dims.groupGap}mm between the two groups.</p>
            )}
            {problems.length > 0 && (
              <div role="alert" className="rounded-lg border-2 border-[#b42318] bg-[#fdecec] p-2 text-[#7a1a12]">
                <strong>⚠ Not ready to print as road legal:</strong>
                <ul className="ml-4 list-disc">
                  {problems.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {!isValidReg(d.reg) && (
                  <button type="button" className="mt-1 rounded-md border border-[#b42318] bg-white px-2 py-1 font-semibold" onClick={() => up({ kind: "show" })}>
                    Make it a show plate
                  </button>
                )}
              </div>
            )}
            {tooBigForSheet && <p className="mt-1 font-semibold text-[#b42318]">⚠ This plate is bigger than an A4 sheet. Only the middle 297 x 210mm will print.</p>}
            {legal && problems.length === 0 && notes.map((n) => (
              <p key={n} className="mt-1 text-[#8a5a00]">ⓘ {n}</p>
            ))}
            <p className="mt-2">
              {sheet ? "Print box: choose the HP, A4, landscape, scale 100%, margins none." : "Print box: choose the Godex, scale 100%, margins none."}
            </p>
            <p role="status" className="font-semibold text-[#b42318]">{msg}</p>
          </div>
        </Panel>
      </div>

      <div className="mt-2 rounded-xl border border-line bg-surface-2 p-2">
        <p className="mb-1 text-xs font-semibold">Plate preview · prints {W} x {H}mm · black only</p>
        <div className="mx-auto" style={{ maxWidth: Math.round((W / H) * (H > 130 ? 190 : 150)) }}>{plate(false)}</div>
      </div>

      <dialog ref={setupBox} className="m-auto w-[min(440px,94vw)] rounded-2xl border border-line p-5 backdrop:bg-black/40">
        <h3 className="font-display text-xl font-bold">Printer set-up</h3>
        <div className="mt-3 grid grid-cols-[1fr_110px] items-center gap-x-3 gap-y-2 text-sm">
          <span className="font-semibold">Printer</span>
          <select className="field col-span-2 w-full" style={small} value={sheet ? "sheet" : "roll"} onChange={(e) => setPrinterPick(e.target.value as "roll" | "sheet")}>
            <option value="roll">Godex G500</option>
            <option value="sheet">HP LaserJet (A4)</option>
          </select>
          <span className="col-span-2 text-xs text-muted">Current plate size: {W}mm x {H}mm. The plate always prints at its true size; width and height change the page size only.</span>
          {(sheet
            ? ([["Left margin fine adjustment (mm)", "hLeft"], ["Top margin fine adjustment (mm)", "hTop"]] as const)
            : ([["Left margin fine adjustment (mm)", "gLeft"], ["Top margin fine adjustment (mm)", "gTop"], ["Width fine adjustment (mm)", "gW"], ["Height fine adjustment (mm)", "gH"], ["Extra paper feed (mm)", "gFeed"]] as const)
          ).map(([label, k]) => (
            <label key={k} className="contents">
              <span>{label}</span>
              <input type="number" step="0.5" className="field w-full" style={small} value={pr[k]} onChange={(e) => upP({ [k]: Number(e.target.value) || 0 })} />
            </label>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={tool} onClick={() => { setupBox.current?.close(); printTest(); }}>Print test card</button>
          <button type="button" className={`${tool} ml-auto border-[#b8901f] bg-gold-soft px-6`} onClick={() => setupBox.current?.close()}>OK</button>
          <button type="button" className={tool} onClick={() => { setPr(before.current); setupBox.current?.close(); }}>Cancel</button>
        </div>
      </dialog>

      <dialog ref={otherBox} className="m-auto max-h-[92vh] w-[min(640px,94vw)] overflow-auto rounded-2xl border border-line p-5 backdrop:bg-black/40">
        <h3 className="font-display text-xl font-bold">Other settings</h3>
        <h4 className="mt-3 text-sm font-bold">Layout</h4>
        <div className="mt-1 grid grid-cols-4 items-end gap-2">
          <Seg label="Lines" value={d.lines} set={(lines) => up({ lines })} options={[[0, "Auto"], [1, "One"], [2, "Two"]] as const} />
          <Seg label="Characters" value={d.chars} set={(chars) => up({ chars })} options={[["auto", "Auto"], ["car", "Car"], ["bike", "Bike"]] as const} />
          <Num label="Raise reg by" value={d.raiseBy} set={(raiseBy) => up({ raiseBy })} />
          <Num label="Top line up" value={d.shiftTop} set={(shiftTop) => up({ shiftTop })} />
          <Num label="Bottom line up" value={d.shiftBottom} set={(shiftBottom) => up({ shiftBottom })} />
          <Num label="Line gap adjust" value={legal ? 0 : d.lineGapAdj} set={(lineGapAdj) => !legal && up({ lineGapAdj })} />
          <Num label="Border size mm" value={d.borderSize} set={(borderSize) => up({ borderSize: Math.max(0.5, borderSize) })} step={0.5} />
          <Num label="Border margin mm" value={d.borderMargin} set={(borderMargin) => up({ borderMargin: Math.max(0, borderMargin) })} />
          <Num label="Flag width mm" value={d.flagW} set={(flagW) => up({ flagW: Math.max(10, flagW) })} />
        </div>
        <h4 className="mt-3 text-sm font-bold">Bottom wording and logo</h4>
        <div className="mt-1 grid grid-cols-4 items-end gap-2">
          <Num label="Line 1 height" value={d.h1} set={(h1) => up({ h1: Math.max(1, h1) })} />
          <Num label="Line 2 height" value={d.h2} set={(h2) => up({ h2: Math.max(1, h2) })} />
          <Txt label="BSAU text prefix" value={d.bsauPrefix} set={(bsauPrefix) => up({ bsauPrefix })} />
          <label className="col-span-4 text-xs">
            <span className="block font-semibold">Logo {d.logo && <button type="button" className="ml-1 underline" onClick={() => up({ logo: "" })}>remove</button>}</span>
            <input
              type="file"
              className="w-full text-xs"
              accept="image/png,image/jpeg,image/svg+xml"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                if (f.size > 300_000) return setMsg("That logo is too big. Use a picture under 300 KB.");
                const rd = new FileReader();
                rd.onload = () => up({ logo: String(rd.result) });
                rd.readAsDataURL(f);
              }}
            />
          </label>
          <Num label="Logo height" value={d.logoH} set={(logoH) => up({ logoH: Math.max(2, logoH) })} />
          <Num label="Logo raise" value={d.logoRaise} set={(logoRaise) => up({ logoRaise })} />
          <Seg label="Logo position" value={d.logoPos} set={(logoPos) => up({ logoPos })} options={[["left", "Left"], ["right", "Right"], ["both", "Both"]] as const} />
        </div>
        <form
          className="mt-3 border-t border-line pt-3 text-xs"
          onSubmit={async (e) => {
            e.preventDefault();
            setFontMsg("Uploading… please wait.");
            const res = await fetch("/api/admin/plate-font", { method: "POST", body: new FormData(e.currentTarget) }).catch(() => null);
            const data = (await res?.json().catch(() => ({}))) as { error?: string; name?: string };
            if (res?.ok && data.name) {
              if (new FormData(e.currentTarget).get("kind") === "bike") {
                setBikeReady(false);
                setUploadedBike(`${data.name} ${Date.now()}`);
              } else {
                setCarReady(false);
                setUploaded(`${data.name} ${Date.now()}`);
              }
              setFontMsg(`✓ Uploaded: ${data.name}. Press OK and the plate will use it.`);
            } else setFontMsg(`⚠ Not uploaded. ${data?.error ?? (res ? `The site answered with error ${res.status}.` : "The site could not be reached.")}`);
          }}
        >
          <p className="text-sm font-bold">Road-legal plate font</p>
          <p className="text-muted">
            Car font: <strong>{uploaded ? uploaded.replace(/ \d+$/, "") : "none yet"}</strong> · Motorbike font: <strong>{uploadedBike ? uploadedBike.replace(/ \d+$/, "") : "none yet"}</strong>. Upload the font files you are licensed to use for UK plates (.ttf or .otf).
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <select name="kind" className="field" style={small} defaultValue="car">
              <option value="car">Car font</option>
              <option value="bike">Motorbike font</option>
            </select>
            <input type="file" name="font" accept=".ttf,.otf,.woff,.woff2" required />
            <button className={`${tool} border-[#b8901f] bg-gold-soft`}>Upload font</button>
          </div>
          <p role="status" className={`mt-1 text-sm font-bold ${fontMsg.startsWith("✓") ? "text-[#1f7a3d]" : "text-[#b42318]"}`}>{fontMsg}</p>
        </form>
        <div className="mt-3 border-t border-line pt-3">
          <p className="text-sm font-bold">HP LaserJet: set it up for plates</p>
          <ol className="mt-1 list-decimal space-y-0.5 pl-6 text-xs">
            <li>Open <strong>Control Panel</strong>, then <strong>View devices and printers</strong>.</li>
            <li>Right-click the <strong>HP LaserJet</strong> and choose <strong>Printing preferences</strong>.</li>
            <li>On <strong>Printing Shortcuts</strong>, set the paper type to <strong>Heavy</strong>.</li>
            <li>On <strong>Layout</strong>, set the orientation to <strong>Landscape</strong>.</li>
            <li>Press <strong>Apply</strong>, then <strong>OK</strong>.</li>
          </ol>
          <div className="mt-2"><Tick wide label="Godex: turn the page sideways (only if the plate prints the wrong way round)" checked={pr.gRotate} set={(gRotate) => upP({ gRotate })} /></div>
        </div>
        <div className="mt-3 text-right"><button type="button" className={`${tool} border-[#b8901f] bg-gold-soft px-6`} onClick={() => otherBox.current?.close()}>OK</button></div>
      </dialog>

      <dialog ref={recordBox} className="m-auto max-h-[90vh] w-[min(1000px,96vw)] overflow-auto rounded-2xl border border-line p-5 backdrop:bg-black/40">
        <div className="mb-2 text-right"><button type="button" className={tool} onClick={() => recordBox.current?.close()}>Close</button></div>
        {children}
      </dialog>

      <dialog ref={savedBox} className="m-auto w-[min(520px,94vw)] rounded-2xl border border-line p-5 backdrop:bg-black/40">
        <h3 className="font-display text-xl font-bold">Saved plates</h3>
        <div className="mt-2 flex flex-wrap items-end gap-2">
          <Txt label="Save this plate as" value={saveName} set={setSaveName} placeholder="e.g. Show plate template" />
          <button type="button" className={tool} disabled={!saveName.trim()} onClick={() => { keepSaved({ ...saved, [saveName.trim().slice(0, 40)]: d }); setSaveName(""); }}>Save plate</button>
        </div>
        <ul className="mt-3 max-h-64 divide-y divide-line overflow-y-auto text-sm">
          {Object.keys(saved).length === 0 && <li className="py-2 text-muted">Nothing saved yet.</li>}
          {Object.entries(saved).map(([name, design]) => (
            <li key={name} className="flex flex-wrap items-center gap-3 py-2">
              <span className="font-semibold">{name}</span>
              <span className="text-muted">{design.reg}</span>
              <button type="button" className="ml-auto underline" onClick={() => { setD({ ...BLANK, ...design }); savedBox.current?.close(); }}>Open</button>
              <button type="button" className="underline" onClick={() => keepSaved(Object.fromEntries(Object.entries(saved).filter(([k]) => k !== name)))}>Delete</button>
            </li>
          ))}
        </ul>
        <div className="mt-3 text-right"><button type="button" className={tool} onClick={() => savedBox.current?.close()}>Close</button></div>
      </dialog>
    </div>
  );
}
