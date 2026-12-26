// The code (10% off, 20% for New Year, 25% for the Boxing Day sale) that changes with the season, so there's always a fresh code to
// shout about (Christmas, New Year, Valentine's, Easter...). It works for
// everyone (not first orders only) and needs nothing set up in the admin:
// checkDiscount (lib/discounts) accepts whichever code is current today.

// `until` is when a short sale stops (only set for sales with a real end worth counting down to).
export type Season = { code: string; name: string; percent: number; until?: number };

const day = 24 * 60 * 60 * 1000;
const utc = (y: number, m: number, d: number) => Date.UTC(y, m - 1, d);

// Easter Sunday (Gregorian), from the anonymous algorithm.
function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), dd = ((h + l - 7 * m + 114) % 31) + 1;
  return utc(y, month, dd);
}

// The last Friday of November, and the Monday after it.
function blackFriday(y: number) {
  let d = utc(y, 11, 30);
  while (new Date(d).getUTCDay() !== 5) d -= day;
  return d;
}

// Third Sunday of June.
function fathersDay(y: number) {
  let d = utc(y, 6, 1);
  while (new Date(d).getUTCDay() !== 0) d += day;
  return d + 14 * day;
}

// A code stays usable for a week after its season ends, so a customer
// who saw it just before the switch isn't turned away.
export function seasonFor(code: string, now = Date.now()): Season | null {
  for (const s of [currentSeason(now), currentSeason(now - 7 * day)]) if (s.code === code) return s;
  return null;
}

export function currentSeason(now = Date.now()): Season {
  const y = new Date(now).getUTCFullYear();
  const yy = String(y % 100).padStart(2, "0");
  const nextYY = String((y + 1) % 100).padStart(2, "0");
  const between = (from: number, to: number) => now >= from && now < to + day;
  const percent = 10;
  // New Year sale: 20% off.
  const newYear = 20;
  // Boxing Day sale: 25% off everything, 26 to 31 December.
  if (between(utc(y, 12, 26), utc(y, 12, 31))) return { code: "BOXING25", name: "Boxing Day", percent: 25, until: utc(y, 12, 31) + day };
  if (between(utc(y, 12, 20), utc(y, 12, 31))) return { code: `NEWYEAR${nextYY}`, name: "New Year", percent: newYear };
  if (between(utc(y, 1, 1), utc(y, 1, 15))) return { code: `NEWYEAR${yy}`, name: "New Year", percent: newYear };
  if (between(utc(y, 2, 1), utc(y, 2, 14))) return { code: `LOVE${yy}`, name: "Valentine's", percent };
  const e = easter(y);
  if (between(e - 21 * day - 7 * day, e - 21 * day)) return { code: `MUM${yy}`, name: "Mother's Day", percent };
  if (between(e - 9 * day, e + day)) return { code: `EASTER${yy}`, name: "Easter", percent };
  const f = fathersDay(y);
  if (between(f - 10 * day, f)) return { code: `DAD${yy}`, name: "Father's Day", percent };
  if (between(utc(y, 7, 15), utc(y, 8, 31))) return { code: `SUMMER${yy}`, name: "Summer", percent };
  if (between(utc(y, 10, 20), utc(y, 10, 31))) return { code: `HALLOWEEN${yy}`, name: "Halloween", percent };
  const bf = blackFriday(y);
  if (between(bf - 4 * day, bf + 3 * day)) return { code: `BLACKFRIDAY${yy}`, name: "Black Friday", percent };
  if (between(utc(y, 12, 1), utc(y, 12, 19))) return { code: `XMAS${yy}`, name: "Christmas", percent };
  return { code: `PLATEDUP${yy}`, name: "PlatedUp", percent };
}
