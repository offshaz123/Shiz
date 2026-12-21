import { cleanReg, isValidReg } from "./plates";

// A rough guide to what a private registration might sell for, shown on the
// Sell & Value page. It's NOT a valuation: the fewer characters, the more it's
// usually worth; old "dateless" styles and regs that read as a word or name
// get a bump. Always shown as a range, with the seller choosing their price.

// Pounds, by number of characters (no spaces).
const byLength: Record<number, [number, number]> = {
  2: [10000, 40000],
  3: [3000, 15000],
  4: [1200, 6000],
  5: [600, 2500],
  6: [350, 1200],
  7: [100, 400],
};

// Digits that read as letters (0→O, 1→I, 5→S...), as in G0 LDY or B16 BOY.
const lookalike: Record<string, string> = { "0": "O", "1": "I", "3": "E", "4": "A", "5": "S", "6": "G", "7": "T", "8": "B" };

const round = (n: number) => (n >= 1000 ? Math.round(n / 100) * 100 : Math.round(n / 10) * 10);

export function estimatePlateValue(input: string): { low: number; high: number; reasons: string[] } | null {
  if (!isValidReg(input)) return null;
  const s = cleanReg(input);
  const [low, high] = byLength[s.length] ?? byLength[7];
  let factor = 1;
  const reasons: string[] = [`${s.length} characters`];
  // Dateless: just letters then numbers (ABC 123) or numbers then letters (1 AB).
  if (/^[A-Z]{1,3}[0-9]{1,4}$/.test(s) || /^[0-9]{1,4}[A-Z]{1,3}$/.test(s)) {
    factor *= 1.6;
    reasons.push("dateless style");
  }
  // A single number like 1, 7 or 10, or a repeated one like 11 or 88.
  const digits = s.replace(/[A-Z]/g, "");
  if (digits.length && (Number(digits) <= 10 || /^(\d)\1+$/.test(digits))) {
    factor *= 1.4;
    reasons.push(`the number ${digits}`);
  }
  // Reads like a word or name once the lookalike digits are swapped.
  const asWord = s.replace(/[0-9]/g, (d) => lookalike[d] ?? d);
  if (/^[A-Z]+$/.test(asWord) && /[AEIOU]/.test(asWord) && s !== asWord && s.length >= 4 && s.length <= 6) {
    factor *= 1.5;
    reasons.push("reads like a word or name");
  }
  // Never more than double the usual range for its length.
  factor = Math.min(factor, 2);
  return { low: round(low * factor), high: round(high * factor), reasons };
}

// Turns "£1,500" or "1500.00" into pence, if it's a sensible asking price.
export function parsePrice(v: unknown) {
  const pounds = Number(String(v ?? "").replace(/[£,\s]/g, ""));
  return Number.isFinite(pounds) && pounds >= 50 && pounds <= 5_000_000 ? Math.round(pounds * 100) : null;
}
