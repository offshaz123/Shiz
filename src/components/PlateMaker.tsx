"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GROUP_GAP, plateLines } from "@/lib/plate-layout";
import { formatReg, isValidReg } from "@/lib/plates";

// Admin → Plate maker: lays a plate out at its real size in millimetres and
// sends it to the printer. Only black is printed (the plate itself is the
// yellow or white), so front and rear print the same.

const SIZES: { id: string; name: string; w: number; h: number }[] = [
  { id: "520x111", name: "520 x 111mm Standard", w: 520, h: 111 },
  { id: "279x203", name: "279 x 203mm Square 4x4 (11 x 8in)", w: 279, h: 203 },
  { id: "229x178", name: "229 x 178mm Motorbike (9 x 7in)", w: 229, h: 178 },
  { id: "284x210", name: "284 x 210mm Square", w: 284, h: 210 },
  { id: "235x178", name: "235 x 178mm Motorcycle", w: 235, h: 178 },
  { id: "639x175", name: "639 x 175mm", w: 639, h: 175 },
  { id: "533x152", name: "533 x 152mm", w: 533, h: 152 },
  { id: "533x125", name: "533 x 125mm", w: 533, h: 125 },
  { id: "520x140", name: "520 x 140mm", w: 520, h: 140 },
  { id: "520x127", name: "520 x 127mm", w: 520, h: 127 },
  { id: "520x120", name: "520 x 120mm", w: 520, h: 120 },
  { id: "330x203", name: "330 x 203mm", w: 330, h: 203 },
  { id: "330x178", name: "330 x 178mm", w: 330, h: 178 },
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
};
const BLANK: Design = {
  reg: "", kind: "legal", sizeId: "520x111", cw: 520, ch: 111, chars: "auto", lines: 0, raiseBy: 0, shiftTop: 0, shiftBottom: 0, lineGapAdj: 0,
  mirror: false, border: false, borderSize: 2, borderMargin: 3, showFont: "Arial", bold: true, italic: false, flag: false, flagW: 41, ident: "",
  textOn: true, line1: "PLATEDUP.CO.UK", line2: "RM12 4TN", line2Pos: "next", h1: 4, h2: 3, raise1: 3, raise2: 3,
  logo: "", logoH: 10, logoRaise: 2, logoPos: "left", bsau: true, bsauPrefix: "Uniplate",
};
// The shop's own wording and sizes are remembered for the next plate.
const SHOP_KEYS = ["line1", "line2", "line2Pos", "h1", "h2", "raise1", "raise2", "bsau", "bsauPrefix", "textOn", "borderSize", "borderMargin", "showFont", "bold", "logo", "logoH", "logoRaise", "logoPos"] as const;

type Printer = { gLeft: number; gTop: number; gW: number; gH: number; gFeed: number; gRotate: boolean; hLeft: number; hTop: number };
// The Godex numbers are the ones from the shop's old Printer Setup box.
const PRINTER: Printer = { gLeft: 0, gTop: 0, gW: -10, gH: 0, gFeed: 0, gRotate: false, hLeft: 0, hTop: 0 };

const KEY = "pu-plate-maker";
const SAVED_KEY = "pu-plate-saved";
const LEGAL = "PlatedUpLegal";
const FALLBACK = "'Barlow Condensed', 'Arial Narrow', sans-serif";

export type MakerStart = { reg: string; w: number; h: number; kind: "legal" | "show"; border: boolean; orderRef: string; font: string; customer: string; address: string };

// How big the ink of each character is in a font, measured at 100px.
function measure(font: string, text: string) {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return null;
  ctx.font = `${font.replace("SIZE", "100px")}`;
  const cap = ctx.measureText("H").actualBoundingBoxAscent || 70;
  const chars = new Map<string, { l: number; r: number; adv: number }>();
  for (const ch of new Set([...text])) {
    const m = ctx.measureText(ch);
    chars.set(ch, { l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, adv: m.width });
  }
  return { cap, chars };
}

const on = "border-[#b8901f] bg-gold-soft";
const off = "border-line bg-white";

function Num({ label, value, set, step = 0.5, hint }: { label: string; value: number; set: (n: number) => void; step?: number; hint?: string }) {
  return (
    <label className="text-sm">
      <span className="mb-1 block font-semibold">{label}</span>
      <input type="number" step={step} className="field h-10 w-full" value={value} onChange={(e) => set(Number(e.target.value) || 0)} />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}
function Txt({ label, value, set, placeholder }: { label: string; value: string; set: (s: string) => void; placeholder?: string }) {
  return (
    <label className="text-sm">
      <span className="mb-1 block font-semibold">{label}</span>
      <input className="field h-10 w-full" value={value} placeholder={placeholder} onChange={(e) => set(e.target.value)} />
    </label>
  );
}
function Tick({ label, checked, set, disabled }: { label: string; checked: boolean; set: (b: boolean) => void; disabled?: boolean }) {
  return (
    <label className={`flex items-center gap-2 text-sm font-semibold ${disabled ? "opacity-50" : ""}`}>
      <input type="checkbox" className="h-5 w-5" checked={checked} disabled={disabled} onChange={(e) => set(e.target.checked)} /> {label}
    </label>
  );
}
function Seg<T extends string | number>({ label, value, set, options }: { label: string; value: T; set: (v: T) => void; options: readonly (readonly [T, string])[] }) {
  return (
    <div className="text-sm">
      <span className="mb-1 block font-semibold">{label}</span>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map(([v, name]) => (
          <button key={String(v)} type="button" aria-pressed={value === v} onClick={() => set(v)} className={`min-h-10 rounded-lg border-2 px-2 font-semibold ${value === v ? on : off}`}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-4">
      <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-bold">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-sm text-white">{n}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

export function PlateMaker({ start, fontName }: { start: MakerStart; fontName: string | null }) {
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
  const [fontReady, setFontReady] = useState(false);
  const [uploaded, setUploaded] = useState(fontName);
  const [msg, setMsg] = useState("");
  const [mounted, setMounted] = useState(false);
  const loaded = useRef(false);
  const up = (patch: Partial<Design>) => setD((v) => ({ ...v, ...patch }));
  const upP = (patch: Partial<Printer>) => setPr((v) => ({ ...v, ...patch }));

  // Settings are kept on this computer, like the printer set-up in the old software.
  useEffect(() => {
    try {
      const kept = JSON.parse(localStorage.getItem(KEY) ?? "null") as { shop?: Partial<Design>; printer?: Partial<Printer> } | null;
      /* eslint-disable react-hooks/set-state-in-effect -- reading saved settings after hydration */
      if (kept?.shop) setD((v) => ({ ...v, ...kept.shop, showFont: start.font || kept.shop?.showFont || v.showFont }));
      if (kept?.printer) setPr((v) => ({ ...v, ...kept.printer }));
      setSaved(JSON.parse(localStorage.getItem(SAVED_KEY) ?? "{}") as Record<string, Design>);
      setMounted(true);
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {
      setMounted(true);
    }
    loaded.current = true;
  }, [start.font]);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      const shop = Object.fromEntries(SHOP_KEYS.map((k) => [k, d[k]]));
      localStorage.setItem(KEY, JSON.stringify({ shop, printer: pr }));
    } catch {}
  }, [d, pr]);

  // The road-legal font file the shop uploaded.
  useEffect(() => {
    if (!uploaded) return;
    let stop = false;
    fetch("/api/admin/plate-font")
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((buf) => new FontFace(LEGAL, buf).load())
      .then((f) => {
        if (stop) return;
        document.fonts.add(f);
        setFontReady(true);
      })
      .catch(() => setMsg("The road-legal font couldn't be loaded. Refresh the page."));
    return () => {
      stop = true;
    };
  }, [uploaded]);

  const legal = d.kind === "legal";
  const size = SIZES.find((x) => x.id === d.sizeId) ?? SIZES[0];
  const W = d.sizeId === "custom" ? Math.max(50, d.cw) : size.w;
  const H = d.sizeId === "custom" ? Math.max(30, d.ch) : size.h;
  const lineCount: 1 | 2 = d.lines || (H >= 150 ? 2 : 1);
  // Motorbike plates use smaller characters: 64mm tall, 44mm wide, 10mm apart.
  const bike = d.chars === "bike" || (d.chars === "auto" && W <= 240);
  const dims = bike ? { charH: 64, charW: 44, gap: 10, lineGap: 13 } : { charH: 79, charW: 50, gap: 11, lineGap: 19 };
  const text = legal && isValidReg(d.reg) ? formatReg(d.reg) : d.reg.toUpperCase().trim();
  const family = legal ? (fontReady ? LEGAL : FALLBACK) : `"${d.showFont.replace(/"/g, "")}", ${FALLBACK}`;
  const weight = legal ? (fontReady ? "400" : "600") : d.bold ? "700" : "400";
  const slant = !legal && d.italic ? "italic" : "normal";
  const left = d.flag ? d.flagW : 0;

  // Each character: where it goes and how big.
  const laid = useMemo(() => {
    const none = { glyphs: [] as { ch: string; x: number; y: number; fs: number; sx: number }[], minX: 0, maxX: 0 };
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
    lines.forEach((line, li) => {
      const base = y0 + capH + li * (capH + gapY) - (lines.length > 1 ? (li === 0 ? d.shiftTop : d.shiftBottom) : 0);
      if (legal) {
        // Legal layout: fixed character spaces, fixed gaps, 33mm between groups.
        const fs = (capH * 100) / m.cap;
        const cells: { ch: string; x: number }[] = [];
        let x = 0;
        line.split(/\s+/).filter(Boolean).forEach((group, gi) => {
          [...group].forEach((ch, ci) => {
            if (ci > 0) x += dims.gap;
            else if (gi > 0) x += GROUP_GAP;
            cells.push({ ch, x });
            x += dims.charW;
          });
        });
        const startX = left + (areaW - x) / 2;
        minX = Math.min(minX, startX);
        maxX = Math.max(maxX, startX + x);
        for (const c of cells) {
          const g = m.chars.get(c.ch) ?? { l: 0, r: 50, adv: 50 };
          const ink = ((g.l + g.r) * fs) / 100;
          const sx = Math.min(1, dims.charW / ink);
          out.push({ ch: c.ch, x: startX + c.x + (dims.charW - ink * sx) / 2 + ((g.l * fs) / 100) * sx, y: base, fs, sx });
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
    return { glyphs: out, minX, maxX };
    // fontReady is here so the layout is measured again once the font has loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, text, family, weight, slant, legal, lineCount, bike, W, H, left, d.raiseBy, d.shiftTop, d.shiftBottom, d.lineGapAdj, d.border, d.borderMargin, d.borderSize, fontReady]);

  // What stops a road-legal plate being printed.
  const problems: string[] = [];
  if (legal && text) {
    if (!isValidReg(d.reg)) problems.push(`"${text}" is not a real UK registration.`);
    else if (laid.glyphs.length && (laid.minX < left + 11 - 0.01 || laid.maxX > W - 11 + 0.01)) problems.push("The registration is too long for this plate size (it needs 11mm clear at each side).");
    if (!d.textOn || !d.line1.trim() || !d.line2.trim()) problems.push("Your name and postcode must be printed at the bottom.");
    if (!d.bsau) problems.push("The BS AU 145e mark must be printed.");
    if (d.mirror) problems.push("A mirrored plate is not road legal.");
    if (!uploaded) problems.push("Upload your road-legal font first (in Printer set-up, below).");
    if (!customer.trim()) problems.push("Type the customer's name for your records.");
    if (!start.orderRef && !docs) problems.push("Tick that you have seen the customer's ID and proof for the registration.");
  }
  const canPrint = !!text && problems.length === 0 && (!legal || fontReady);

  // Two-line plates that fit on A4 go on the HP; the rest on the plate printer.
  const sheet = (printerPick || (W <= 290 && H <= 205 && H > 130 ? "sheet" : "roll")) === "sheet";
  const pw = sheet ? W : W + pr.gW;
  const ph = sheet ? H : H + pr.gH;
  const pageW = sheet ? 297 : pr.gRotate ? ph + pr.gFeed : pw;
  const pageH = sheet ? 210 : pr.gRotate ? pw : ph + pr.gFeed;
  const offX = sheet ? (297 - W) / 2 + pr.hLeft : pr.gLeft;
  const offY = sheet ? (210 - H) / 2 + pr.hTop : pr.gTop;

  // The small wording sits inside the border when there is one.
  const inside = d.border ? d.borderMargin + d.borderSize + 1.5 : 0;
  const y1 = H - Math.max(d.raise1, inside);
  const y2 = d.line2Pos === "above" ? y1 - d.h1 - 1 : H - Math.max(d.raise2, inside);
  const cx = left + (W - left) / 2;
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
            Test card: the box should measure {W} x {H}mm. Marks along the top are 10mm apart.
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
            <text x={W - 14} y={H - Math.max(3, inside)} textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="4.2">
              {d.bsauPrefix} BS AU 145e
            </text>
          )}
          {!legal && (
            <text x={W - 14} y={H - Math.max(3, inside)} textAnchor="end" fontFamily="Arial, sans-serif" fontSize="3.5">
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
    <div>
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

      {/* The plate stays in view while the options are changed. */}
      <div className="sticky top-0 z-10 -mx-1 rounded-2xl border border-line bg-surface-2 p-3 shadow-sm">
        <p className="mb-2 text-sm font-semibold">
          Plate preview · prints {W} x {H}mm · black only
        </p>
        <div className="mx-auto" style={{ maxWidth: H > 130 ? 380 : 760 }}>{plate(false)}</div>
        {legal && text && problems.length === 0 && (
          <p className="mt-2 text-sm font-semibold text-[#1f7a3d]">
            ✓ Road legal layout: {dims.charH}mm characters, {dims.gap}mm apart, 33mm between the two groups.
          </p>
        )}
        {problems.length > 0 && (
          <div role="alert" className="mt-2 rounded-xl border-2 border-[#b42318] bg-[#fdecec] p-3 text-sm text-[#7a1a12]">
            <strong>⚠ This can&apos;t be printed as a road-legal plate yet:</strong>
            <ul className="ml-5 list-disc">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {!isValidReg(d.reg) && (
              <button type="button" className="mt-2 rounded-lg border border-[#b42318] bg-white px-3 py-1 font-semibold" onClick={() => up({ kind: "show" })}>
                Make it a show plate
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Step n={1} title="The plate">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm sm:col-span-2">
              <span className="mb-1 block font-semibold">{legal ? "Registration" : "Show plate text"}</span>
              <input className="field h-12 w-full text-xl font-bold uppercase tracking-widest" value={d.reg} onChange={(e) => up({ reg: e.target.value.toUpperCase() })} maxLength={16} />
            </label>
            <Seg label="Type" value={d.kind} set={(kind) => up({ kind })} options={[["legal", "Road legal"], ["show", "Show plate"]] as const} />
            <label className="text-sm">
              <span className="mb-1 block font-semibold">Plate size</span>
              <select className="field h-10 w-full" value={d.sizeId} onChange={(e) => { up({ sizeId: e.target.value }); setPrinterPick(""); }}>
                {SIZES.map((x) => (
                  <option key={x.id} value={x.id}>{x.name}</option>
                ))}
              </select>
            </label>
            {d.sizeId === "custom" && (
              <>
                <Num label="Width (mm)" value={d.cw} set={(cw) => up({ cw })} step={1} />
                <Num label="Height (mm)" value={d.ch} set={(ch) => up({ ch })} step={1} />
              </>
            )}
            {!legal && (
              <>
                <Txt label="Font (any font on this computer)" value={d.showFont} set={(showFont) => up({ showFont })} placeholder="Arial" />
                <div className="flex items-end gap-4 pb-2">
                  <Tick label="Bold" checked={d.bold} set={(bold) => up({ bold })} />
                  <Tick label="Italic" checked={d.italic} set={(italic) => up({ italic })} />
                </div>
              </>
            )}
            {legal && <p className="text-xs text-muted sm:col-span-2">Road-legal plates always use your road-legal font and the legal spacing. These can&apos;t be changed.</p>}
          </div>
        </Step>

        <Step n={2} title="Extras">
          <div className="grid gap-3 sm:grid-cols-2">
            <Tick label="Black border" checked={d.border} set={(border) => up({ border })} />
            <Tick label="Leave space for a flag (left side)" checked={d.flag} set={(flag) => up({ flag })} />
            {d.border && (
              <>
                <Num label="Border thickness (mm)" value={d.borderSize} set={(borderSize) => up({ borderSize: Math.max(0.5, borderSize) })} />
                <Num label="Border distance from edge (mm)" value={d.borderMargin} set={(borderMargin) => up({ borderMargin: Math.max(0, borderMargin) })} />
              </>
            )}
            {d.flag && (
              <>
                <Num label="Flag space width (mm)" value={d.flagW} set={(flagW) => up({ flagW: Math.max(10, flagW) })} step={1} />
                <Txt label="Letters under the flag (e.g. UK)" value={d.ident} set={(ident) => up({ ident: ident.toUpperCase().slice(0, 4) })} />
              </>
            )}
            <div className="sm:col-span-2">
              <Tick label="Print wording at the bottom" checked={d.textOn} set={(textOn) => up({ textOn })} />
            </div>
            {d.textOn && (
              <>
                <Txt label="Line 1 (your name)" value={d.line1} set={(line1) => up({ line1 })} />
                <Txt label="Line 2 (your postcode)" value={d.line2} set={(line2) => up({ line2 })} />
              </>
            )}
            {legal && <Tick label="Print BS AU 145e mark" checked={d.bsau} set={(bsau) => up({ bsau })} />}
          </div>
        </Step>

        <Step n={3} title="Customer record">
          <div className="grid gap-3 sm:grid-cols-2">
            <Txt label="Customer name" value={customer} set={setCustomer} />
            <Txt label="Address or postcode" value={address} set={setAddress} />
            {start.orderRef ? (
              <p className="text-sm text-muted sm:col-span-2">For order {start.orderRef}. The customer&apos;s documents are kept with the order.</p>
            ) : (
              <div className="sm:col-span-2">
                <Tick label="I have seen the customer's ID and their proof for this registration" checked={docs} set={setDocs} />
              </div>
            )}
          </div>
        </Step>

        <Step n={4} title="Print">
          <Seg label="Printer" value={sheet ? "sheet" : "roll"} set={(v) => setPrinterPick(v)} options={[["roll", "Godex (plate roll)"], ["sheet", "HP (A4 sheet)"]] as const} />
          <p className="mt-2 text-sm">
            {sheet ? "In the print box choose the HP printer, A4, landscape, scale 100%, margins none. The HP must be set to Heavy paper (steps are in Printer set-up below)." : "In the print box choose the Godex printer, scale 100%, margins none."}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-gold" onClick={() => print(1)} disabled={!canPrint}>🖨 Print plate</button>
            <button type="button" className="btn btn-white border border-line" onClick={() => print(2)} disabled={!canPrint}>🖨🖨 Print pair</button>
            <button type="button" className="text-sm font-semibold underline" onClick={() => { setD((v) => ({ ...v, reg: "" })); setCustomer(""); setAddress(""); setDocs(false); }}>
              New plate
            </button>
          </div>
          <p role="status" className="mt-2 text-sm font-semibold text-[#b42318]">{msg}</p>
        </Step>
      </div>

      <details className="mt-4 rounded-2xl border border-line bg-white p-4">
        <summary className="cursor-pointer font-display text-lg font-bold">More plate settings</summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          <Num label="Raise registration by (mm)" value={d.raiseBy} set={(raiseBy) => up({ raiseBy })} />
          <Seg label="Lines" value={d.lines} set={(lines) => up({ lines })} options={[[0, "Auto"], [1, "One"], [2, "Two"]] as const} />
          <Seg label="Character size" value={d.chars} set={(chars) => up({ chars })} options={[["auto", "Auto"], ["car", "Car"], ["bike", "Bike"]] as const} />
          <div className="flex items-end pb-2"><Tick label="Mirror plate" checked={d.mirror} set={(mirror) => up({ mirror })} /></div>
          {lineCount === 2 && (
            <>
              <Num label="Shift top line up (mm)" value={d.shiftTop} set={(shiftTop) => up({ shiftTop })} />
              <Num label="Shift bottom line up (mm)" value={d.shiftBottom} set={(shiftBottom) => up({ shiftBottom })} />
              {!legal && <Num label="Line gap adjust (mm)" value={d.lineGapAdj} set={(lineGapAdj) => up({ lineGapAdj })} />}
            </>
          )}
          <Num label="Line 1 height (mm)" value={d.h1} set={(h1) => up({ h1: Math.max(1, h1) })} />
          <Num label="Line 1 raise (mm)" value={d.raise1} set={(raise1) => up({ raise1 })} />
          <Num label="Line 2 height (mm)" value={d.h2} set={(h2) => up({ h2: Math.max(1, h2) })} />
          <Num label="Line 2 raise (mm)" value={d.raise2} set={(raise2) => up({ raise2 })} />
          <Seg label="Line 2 goes" value={d.line2Pos} set={(line2Pos) => up({ line2Pos })} options={[["next", "Next to"], ["above", "Above"]] as const} />
          <Txt label="BS AU prefix" value={d.bsauPrefix} set={(bsauPrefix) => up({ bsauPrefix })} />
        </div>
        <div className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2 md:grid-cols-4">
          <label className="text-sm md:col-span-2">
            <span className="mb-1 block font-semibold">Logo (black picture, prints by the bottom wording)</span>
            <input
              type="file"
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
            {d.logo && <button type="button" className="ml-2 underline" onClick={() => up({ logo: "" })}>Remove logo</button>}
          </label>
          {d.logo && (
            <>
              <Num label="Logo height (mm)" value={d.logoH} set={(logoH) => up({ logoH: Math.max(2, logoH) })} />
              <Num label="Logo raise (mm)" value={d.logoRaise} set={(logoRaise) => up({ logoRaise })} />
              <Seg label="Logo position" value={d.logoPos} set={(logoPos) => up({ logoPos })} options={[["left", "Left of text"], ["right", "Right"], ["both", "Both sides"]] as const} />
            </>
          )}
        </div>
      </details>

      <details className="mt-4 rounded-2xl border border-line bg-white p-4">
        <summary className="cursor-pointer font-display text-lg font-bold">Printer set-up</summary>
        <p className="mt-3 rounded-lg bg-[#fdf8e7] p-3 text-sm">
          <strong>Where to find your numbers:</strong> open your old plate software and press <strong>Printer Setup</strong> on the top bar. Copy the numbers from that box into the Godex boxes here. Set them once and this computer remembers them.
        </p>
        <h4 className="mt-4 font-semibold">Godex (plate roll)</h4>
        <div className="mt-2 grid gap-4 sm:grid-cols-2 md:grid-cols-5">
          <Num label="Left margin adjust (mm)" value={pr.gLeft} set={(gLeft) => upP({ gLeft })} />
          <Num label="Top margin adjust (mm)" value={pr.gTop} set={(gTop) => upP({ gTop })} />
          <Num label="Width adjust (mm)" value={pr.gW} set={(gW) => upP({ gW })} hint="Copied from your old set-up (-10)" />
          <Num label="Height adjust (mm)" value={pr.gH} set={(gH) => upP({ gH })} />
          <Num label="Extra paper feed (mm)" value={pr.gFeed} set={(gFeed) => upP({ gFeed: Math.max(0, gFeed) })} />
        </div>
        <div className="mt-3"><Tick label="Turn the page sideways (only if the plate prints the wrong way round)" checked={pr.gRotate} set={(gRotate) => upP({ gRotate })} /></div>
        <h4 className="mt-4 font-semibold">HP (A4 sheet)</h4>
        <ol className="mt-2 list-decimal space-y-1 rounded-lg bg-surface p-3 pl-8 text-sm">
          <li>Open <strong>Control Panel</strong>, then <strong>View devices and printers</strong>.</li>
          <li>Right-click the <strong>HP LaserJet</strong> and choose <strong>Printing preferences</strong>.</li>
          <li>On <strong>Printing Shortcuts</strong>, set the paper type to <strong>Heavy</strong>.</li>
          <li>On <strong>Layout</strong>, set the orientation to <strong>Landscape</strong>.</li>
          <li>Press <strong>Apply</strong>, then <strong>OK</strong>.</li>
        </ol>
        <div className="mt-2 grid gap-4 sm:grid-cols-2 md:grid-cols-5">
          <Num label="Move right (mm)" value={pr.hLeft} set={(hLeft) => upP({ hLeft })} />
          <Num label="Move down (mm)" value={pr.hTop} set={(hTop) => upP({ hTop })} />
        </div>
        <button type="button" className="btn btn-white mt-4 min-h-10 border border-line px-4 text-sm" onClick={printTest}>Print test card</button>
        <p className="mt-1 text-xs text-muted">The test card prints a box the size of the plate with marks every 10mm. Measure it with a ruler.</p>
        <form
          className="mt-5 border-t border-line pt-4 text-sm"
          onSubmit={async (e) => {
            e.preventDefault();
            setMsg("Uploading…");
            const res = await fetch("/api/admin/plate-font", { method: "POST", body: new FormData(e.currentTarget) }).catch(() => null);
            const data = (await res?.json().catch(() => ({}))) as { error?: string; name?: string };
            if (res?.ok && data.name) {
              setFontReady(false);
              setUploaded(`${data.name} ${Date.now()}`);
              setMsg("");
            } else setMsg(data?.error ?? "Couldn't upload the font.");
          }}
        >
          <p className="font-semibold">Road-legal plate font</p>
          <p className="text-muted">{uploaded ? `In use: ${uploaded.replace(/ \d+$/, "")}` : "None uploaded yet."} Upload the font file you are licensed to use for UK plates (.ttf or .otf).</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <input type="file" name="font" accept=".ttf,.otf,.woff,.woff2" required />
            <button className="btn btn-white min-h-10 border border-line px-4 text-sm">Upload font</button>
          </div>
        </form>
      </details>

      <details className="mt-4 rounded-2xl border border-line bg-white p-4">
        <summary className="cursor-pointer font-display text-lg font-bold">Saved plates ({Object.keys(saved).length})</summary>
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <Txt label="Save this plate as" value={saveName} set={setSaveName} placeholder="e.g. Show plate template" />
          <button type="button" className="btn btn-white min-h-10 border border-line px-4 text-sm" disabled={!saveName.trim()} onClick={() => { keepSaved({ ...saved, [saveName.trim().slice(0, 40)]: d }); setSaveName(""); }}>
            Save plate
          </button>
        </div>
        <ul className="mt-3 divide-y divide-line text-sm">
          {Object.entries(saved).map(([name, design]) => (
            <li key={name} className="flex flex-wrap items-center gap-3 py-2">
              <span className="font-semibold">{name}</span>
              <span className="text-muted">{design.reg}</span>
              <button type="button" className="underline" onClick={() => setD({ ...BLANK, ...design })}>Open</button>
              <button type="button" className="underline" onClick={() => keepSaved(Object.fromEntries(Object.entries(saved).filter(([k]) => k !== name)))}>Delete</button>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
