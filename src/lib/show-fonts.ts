// Fonts customers can pick for SHOW plates only (road-legal plates must use
// the standard plate font). Each one is a font installed in the shop's plate
// printing software, so `name` is exactly what to pick there.
//
// Customers' phones don't have these fonts, so the preview uses the closest
// free lookalike (`css`), falling back to the real font where the device has it.
// `width` is how wide the letters are compared with the standard plate font,
// which sets how many characters fit on a 520mm plate (`max`).

export type ShowFontId =
  | "plate"
  | "arial"
  | "arial-black"
  | "bahnschrift"
  | "bahnschrift-condensed"
  | "calibri"
  | "cambria"
  | "times"
  | "trebuchet"
  | "verdana"
  | "tahoma"
  | "segoe-black"
  | "lucida-console"
  | "sitka"
  | "celtic";

export type ShowFont = { id: ShowFontId; name: string; css: string; weight: number; width: number; max: number };

const f = (id: ShowFontId, name: string, css: string, weight: number, width: number): ShowFont => ({
  id,
  name,
  css,
  weight,
  width,
  max: width <= 1.05 ? 12 : width <= 1.3 ? 10 : width <= 1.45 ? 9 : 8,
});

export const showFonts: ShowFont[] = [
  f("plate", "Standard plate font", "var(--font-plate)", 600, 1),
  f("bahnschrift-condensed", "Bahnschrift Condensed", '"Bahnschrift Condensed", var(--font-plate)', 600, 1.05),
  f("bahnschrift", "Bahnschrift", 'Bahnschrift, var(--font-sf-barlow), sans-serif', 600, 1.25),
  f("arial", "Arial", 'Arial, var(--font-sf-arimo), sans-serif', 700, 1.35),
  f("arial-black", "Arial Black", '"Arial Black", var(--font-sf-archivo), sans-serif', 400, 1.65),
  f("calibri", "Calibri", 'Calibri, var(--font-sf-carlito), sans-serif', 700, 1.2),
  f("cambria", "Cambria", 'Cambria, var(--font-sf-caladea), serif', 700, 1.3),
  f("times", "Times New Roman", '"Times New Roman", var(--font-sf-tinos), serif', 700, 1.35),
  f("trebuchet", "Trebuchet MS", '"Trebuchet MS", var(--font-sf-fira), sans-serif', 700, 1.3),
  f("verdana", "Verdana", 'Verdana, var(--font-sf-opensans), sans-serif', 700, 1.5),
  f("tahoma", "Tahoma", 'Tahoma, var(--font-sf-ptsans), sans-serif', 700, 1.3),
  f("segoe-black", "Segoe UI Black", '"Segoe UI Black", var(--font-body), sans-serif', 900, 1.5),
  f("lucida-console", "Lucida Console", '"Lucida Console", var(--font-sf-cousine), monospace', 400, 1.3),
  f("sitka", "Sitka Banner", '"Sitka Banner", var(--font-sf-serif), serif', 700, 1.3),
  f("celtic", "Celtic", 'Celtic, var(--font-sf-uncial), serif', 400, 2.05),
];

export const showFontOf = (id: string | undefined) => showFonts.find((x) => x.id === id) ?? showFonts[0];
