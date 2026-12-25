"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GROUP_GAP, plateLines } from "@/lib/plate-layout";
import { formatReg, isValidReg, sizes } from "@/lib/plates";

// Admin → Plate maker: lays a plate out at its real size in millimetres and
// sends it to the plate printer. Only black is printed (the plate itself is
// the yellow or white), so front and rear print the same.

type Settings = {
  line1: string;
  line2: string;
  bsauPrefix: string;
  showBsau: boolean;
  left: number;
  top: number;
  widthAdj: number;
  heightAdj: number;
  rotate: boolean;
  showFont: string;
  bold: boolean;
};
const DEFAULTS: Settings = { line1: "PLATEDUP.CO.UK", line2: "RM12 4TN", bsauPrefix: "Uniplate", showBsau: true, left: 0, top: 0, widthAdj: 0, heightAdj: 0, rotate: false, showFont: "Arial Black", bold: true };
const KEY = "pu-plate-maker";
const LEGAL = "PlatedUpLegal";
const FALLBACK = "'Barlow Condensed', 'Arial Narrow', sans-serif";

export type MakerStart = { reg: string; size: string; kind: "legal" | "show"; border: boolean; orderRef: string; font: string };

// How big the ink of each character is in a font, measured at 100px.
function measure(family: string, weight: string, text: string) {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return null;
  ctx.font = `${weight} 100px ${family}`;
  const cap = ctx.measureText("H").actualBoundingBoxAscent || 70;
  const chars = new Map<string, { l: number; r: number; adv: number }>();
  for (const ch of new Set([...text])) {
    const m = ctx.measureText(ch);
    chars.set(ch, { l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, adv: m.width });
  }
  return { cap, chars };
}

export function PlateMaker({ start, fontName }: { start: MakerStart; fontName: string | null }) {
  const [reg, setReg] = useState(start.reg);
  const [sizeId, setSizeId] = useState(start.size);
  const [kind, setKind] = useState(start.kind);
  const [border, setBorder] = useState(start.border);
  const [mirror, setMirror] = useState(false);
  // Which printer: the plate printer (Godex roll) or the HP on an A4 sheet. Empty means pick by plate size.
  const [printerPick, setPrinterPick] = useState<"" | "roll" | "sheet">("");
  const [s, setS] = useState<Settings>({ ...DEFAULTS, showFont: start.font || DEFAULTS.showFont });
  const [fontReady, setFontReady] = useState(false);
  const [uploaded, setUploaded] = useState(fontName);
  const [msg, setMsg] = useState("");
  const loaded = useRef(false);
  // Fonts can only be measured in the browser, so the plate is drawn after the page has loaded.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only measuring starts after hydration
    setMounted(true);
  }, []);

  // Settings are kept on this computer, like the printer set-up in the old software.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Settings> | null;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading saved settings after hydration
      if (saved) setS((v) => ({ ...v, ...saved, showFont: start.font || saved.showFont || v.showFont }));
    } catch {}
    loaded.current = true;
  }, [start.font]);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {}
  }, [s]);

  // The road-legal font file the shop uploaded.
  useEffect(() => {
    if (!uploaded) return;
    let off = false;
    fetch("/api/admin/plate-font")
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((buf) => new FontFace(LEGAL, buf).load())
      .then((f) => {
        if (off) return;
        document.fonts.add(f);
        setFontReady(true);
      })
      .catch(() => setMsg("The road-legal font couldn't be loaded. Refresh the page."));
    return () => {
      off = true;
    };
  }, [uploaded]);

  const size = sizes.find((x) => x.id === sizeId) ?? sizes[0];
  const legal = kind === "legal";
  const text = legal && isValidReg(reg) ? formatReg(reg) : reg.toUpperCase().trim();
  const legalFontOk = legal ? fontReady : true;
  const family = legal ? (fontReady ? LEGAL : FALLBACK) : `"${s.showFont.replace(/"/g, "")}", ${FALLBACK}`;
  const weight = legal ? (fontReady ? "400" : "600") : s.bold ? "700" : "400";
  const W = size.width;
  const H = size.height;

  // Each character: where it goes and how big, in millimetres.
  const glyphs = useMemo(() => {
    if (!mounted || !text) return [];
    const m = measure(family, weight, text);
    if (!m) return [];
    const lines = plateLines(text, size.lines);
    const margin = 11;
    const out: { ch: string; x: number; y: number; fs: number; sx: number }[] = [];
    const capH = size.charH;
    const totalH = lines.length * capH + (lines.length - 1) * size.lineGap;
    const y0 = (H - totalH) / 2 - (lines.length > 1 ? 2 : 0);
    lines.forEach((line, li) => {
      const base = y0 + capH + li * (capH + size.lineGap);
      if (legal) {
        // 79mm characters in 50mm spaces, 11mm apart, 33mm between groups.
        const fs = (capH * 100) / m.cap;
        const cells: { ch: string; x: number }[] = [];
        let x = 0;
        line.split(/\s+/).filter(Boolean).forEach((group, gi) => {
          [...group].forEach((ch, ci) => {
            if (ci > 0) x += size.gap;
            else if (gi > 0) x += GROUP_GAP;
            cells.push({ ch, x });
            x += size.charW;
          });
        });
        const startX = (W - x) / 2;
        for (const c of cells) {
          const g = m.chars.get(c.ch) ?? { l: 0, r: 50, adv: 50 };
          const ink = ((g.l + g.r) * fs) / 100;
          const sx = Math.min(1, size.charW / ink);
          // The ink is centred in its space.
          out.push({ ch: c.ch, x: startX + c.x + (size.charW - ink * sx) / 2 + ((g.l * fs) / 100) * sx, y: base, fs, sx });
        }
      } else {
        // Show plates: the customer's own spacing, as big as fits.
        const adv = [...line].reduce((n, ch) => n + (m.chars.get(ch)?.adv ?? 50), 0) || 1;
        const fs = Math.min((capH * 100) / m.cap, ((W - margin * 2 - (border ? 10 : 0)) * 100) / adv);
        let x = (W - (adv * fs) / 100) / 2;
        for (const ch of line) {
          out.push({ ch, x, y: base - (capH - (m.cap * fs) / 100) / 2, fs, sx: 1 });
          x += ((m.chars.get(ch)?.adv ?? 50) * fs) / 100;
        }
      }
    });
    return out;
    // fontReady is here so the layout is measured again once the font has loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, text, family, weight, size, legal, border, W, H, fontReady]);

  // A road-legal plate must be a real registration, laid out the legal way.
  const notReg = legal && !!text && !isValidReg(reg);
  const tooWide = legal && glyphs.length > 0 && (glyphs[0].x < 11 - 0.01);
  // Two-line plates (motorbike, 4x4) go on the HP; long plates on the plate printer.
  const sheet = (printerPick || (size.lines === 2 ? "sheet" : "roll")) === "sheet";
  // The fine adjustments are for the plate printer only; the HP prints in the middle of an A4 sheet.
  const pw = sheet ? W : W + s.widthAdj;
  const ph = sheet ? H : H + s.heightAdj;
  const page = sheet ? "297mm 210mm" : s.rotate ? `${ph}mm ${pw}mm` : `${pw}mm ${ph}mm`;
  const offX = sheet ? (297 - W) / 2 : s.left;
  const offY = sheet ? (210 - H) / 2 : s.top;

  const print = async () => {
    setMsg("");
    await fetch("/api/admin/plate-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reg: text, kind, size: `${W} x ${H}mm`, side: "", orderRef: start.orderRef }),
    }).catch(() => {});
    window.print();
  };

  // The small wording sits inside the border when there is one.
  const footY = border ? H - 8 : H - 3.2;
  // Drawn twice: once on the page, and once on its own for the printer.
  const plate = (forPrint: boolean) => (
        <svg id={forPrint ? undefined : "print-plate"} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`} width={`${pw}mm`} height={`${ph}mm`} preserveAspectRatio="none" style={forPrint ? { display: "block" } : { maxWidth: "100%", height: "auto", display: "block" }}>
          <rect className="screen-only" width={W} height={H} rx="7" fill="#fff" stroke="#bbb" strokeWidth="1" />
          <g transform={mirror ? `translate(${W} 0) scale(-1 1)` : undefined} fill="#000">
            {border && <rect x="5" y="5" width={W - 10} height={H - 10} rx="5" fill="none" stroke="#000" strokeWidth="2" />}
            {glyphs.map((g, i) => (
              <text key={i} transform={`translate(${g.x} ${g.y}) scale(${g.sx} 1)`} fontFamily={family} fontWeight={weight} fontSize={g.fs} style={{ whiteSpace: "pre" }}>
                {g.ch}
              </text>
            ))}
            {legal ? (
              <>
                <text x={W / 2} y={footY} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="4">
                  {s.line1}
                  <tspan dx="3" fontSize="3">{s.line2}</tspan>
                </text>
                {s.showBsau && (
                  <text x={W - 14} y={footY} textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="3">
                    {s.bsauPrefix} BS AU 145e
                  </text>
                )}
              </>
            ) : (
              <text x={W / 2} y={footY} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="3">
                SHOW PLATE · NOT FOR ROAD USE
              </text>
            )}
          </g>
        </svg>
  );

  const num = (label: string, k: "left" | "top" | "widthAdj" | "heightAdj") => (
    <label className="text-sm">
      <span className="mb-1 block font-semibold">{label}</span>
      <input type="number" step="0.5" className="field h-10 w-full" value={s[k]} onChange={(e) => setS({ ...s, [k]: Number(e.target.value) || 0 })} />
    </label>
  );

  return (
    <div>
      <style>{`#print-root { display: none } @media print { @page { size: ${page}; margin: 0 } html, body { margin: 0 !important; padding: 0 !important; background: #fff !important } body > *:not(#print-root) { display: none !important } #print-root { display: block; position: absolute; left: ${offX}mm; top: ${offY}mm } #print-root .screen-only { display: none } }`}</style>

      {mounted && createPortal(<div id="print-root">{plate(true)}</div>, document.body)}

      {legal && !uploaded && (
        <div role="alert" className="mb-4 rounded-xl border-2 border-[#b42318] bg-[#fdecec] p-4 text-sm text-[#7a1a12]">
          <strong>⚠ Road-legal plates can&apos;t be printed from here yet.</strong> The font on screen is only a look-alike. Upload your road-legal plate font file below first. Show plates can be printed now.
        </div>
      )}

      <div className="grid gap-4 rounded-2xl border border-line bg-white p-4 md:grid-cols-3">
        <label className="text-sm md:col-span-1">
          <span className="mb-1 block font-semibold">{legal ? "Registration" : "Show plate text"}</span>
          <input className="field h-12 w-full text-xl font-bold uppercase tracking-widest" value={reg} onChange={(e) => setReg(e.target.value.toUpperCase())} maxLength={14} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-semibold">Plate size</span>
          <select className="field h-12 w-full" value={sizeId} onChange={(e) => {
            setSizeId(e.target.value as typeof sizeId);
            setPrinterPick("");
          }}>
            {sizes.filter((x) => !x.hex).map((x) => (
              <option key={x.id} value={x.id}>
                {x.width}mm x {x.height}mm {x.short}
              </option>
            ))}
          </select>
        </label>
        <div className="text-sm">
          <span className="mb-1 block font-semibold">Type</span>
          <div className="grid grid-cols-2 gap-2">
            {(["legal", "show"] as const).map((k) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`h-12 rounded-lg border-2 font-semibold ${kind === k ? "border-[#b8901f] bg-gold-soft" : "border-line bg-white"}`}>
                {k === "legal" ? "Road legal" : "Show plate"}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-4 text-sm">
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" className="h-5 w-5" checked={border} onChange={(e) => setBorder(e.target.checked)} /> Black border
          </label>
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" className="h-5 w-5" checked={mirror} onChange={(e) => setMirror(e.target.checked)} /> Mirror plate
          </label>
        </div>
        <div className="text-sm">
          <span className="mb-1 block font-semibold">Printer</span>
          <div className="grid grid-cols-2 gap-2">
            {([["roll", "Godex (plate roll)"], ["sheet", "HP (A4 sheet)"]] as const).map(([k, name]) => (
              <button key={k} type="button" aria-pressed={sheet === (k === "sheet")} onClick={() => setPrinterPick(k)} className={`h-10 rounded-lg border-2 font-semibold ${sheet === (k === "sheet") ? "border-[#b8901f] bg-gold-soft" : "border-line bg-white"}`}>
                {name}
              </button>
            ))}
          </div>
        </div>
        {!legal && (
          <label className="text-sm">
            <span className="mb-1 block font-semibold">Font (a font on this computer)</span>
            <input className="field h-10 w-full" value={s.showFont} onChange={(e) => setS({ ...s, showFont: e.target.value })} placeholder="Arial Black" />
            <span className="mt-2 flex items-center gap-2 font-semibold">
              <input type="checkbox" className="h-5 w-5" checked={s.bold} onChange={(e) => setS({ ...s, bold: e.target.checked })} /> Bold
            </span>
          </label>
        )}
      </div>

      <p className="mt-5 text-sm font-semibold">Plate preview (real size when printed: {W} x {H}mm)</p>
      <div className="mt-2 overflow-x-auto rounded-2xl border border-line bg-surface-2 p-4">
        {plate(false)}
      </div>
      {legal && !!text && !notReg && !tooWide && (
        <p className="mt-2 text-sm font-semibold text-[#1f7a3d]">✓ Legal layout: {size.charH}mm characters, {size.gap}mm apart, 33mm between the two groups, no changes to spacing.</p>
      )}
      {notReg && (
        <div role="alert" className="mt-2 rounded-xl border-2 border-[#b42318] bg-[#fdecec] p-3 text-sm text-[#7a1a12]">
          <strong>⚠ This is not road legal.</strong> &quot;{text}&quot; is not a real UK registration, so it can&apos;t be made as a road-legal plate. Check the registration, or make it as a show plate.
          <button type="button" className="ml-2 rounded-lg border border-[#b42318] bg-white px-3 py-1 font-semibold" onClick={() => setKind("show")}>
            Make it a show plate
          </button>
        </div>
      )}
      {tooWide && <p role="alert" className="mt-2 text-sm font-semibold text-[#b42318]">⚠ This registration is too long to keep the 11mm side margin on this plate size.</p>}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-gold" onClick={print} disabled={!text || !legalFontOk || notReg || tooWide}>
          🖨 Print plate
        </button>
        <span className="text-sm font-semibold">
          {sheet ? "In the print box choose the HP printer, A4, landscape, scale 100%." : "In the print box choose the Godex printer, scale 100%."}
        </span>
        {start.orderRef && <span className="text-sm text-muted">For order {start.orderRef}</span>}
        <span role="status" className="text-sm font-semibold text-[#b42318]">{msg}</span>
      </div>

      <details className="mt-6 rounded-2xl border border-line bg-white p-4">
        <summary className="cursor-pointer font-display text-lg font-bold">Printer set-up and plate wording</summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {num("Left margin adjust (mm)", "left")}
          {num("Top margin adjust (mm)", "top")}
          {num("Width adjust (mm)", "widthAdj")}
          {num("Height adjust (mm)", "heightAdj")}
          <label className="text-sm">
            <span className="mb-1 block font-semibold">Bottom line 1</span>
            <input className="field h-10 w-full" value={s.line1} onChange={(e) => setS({ ...s, line1: e.target.value })} />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-semibold">Bottom line 2 (postcode)</span>
            <input className="field h-10 w-full" value={s.line2} onChange={(e) => setS({ ...s, line2: e.target.value })} />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-semibold">BS AU prefix</span>
            <input className="field h-10 w-full" value={s.bsauPrefix} onChange={(e) => setS({ ...s, bsauPrefix: e.target.value })} />
          </label>
          <div className="flex flex-col justify-end gap-2 text-sm font-semibold">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-5 w-5" checked={s.showBsau} onChange={(e) => setS({ ...s, showBsau: e.target.checked })} /> Print BS AU mark
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-5 w-5" checked={s.rotate} onChange={(e) => setS({ ...s, rotate: e.target.checked })} /> Turn the page sideways
            </label>
          </div>
        </div>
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
    </div>
  );
}
