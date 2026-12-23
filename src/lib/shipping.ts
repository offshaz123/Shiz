// Where we post to, and the extra charges (safe to use in the browser too).
// UK: the fixed prices in lib/plates (delivery), plus REMOTE_SURCHARGE for
// Northern Ireland, the Highlands and islands. Europe: Packlink's cheapest
// price for the address plus INTERNATIONAL_MARKUP (lib/packlink quote).

export const REMOTE_SURCHARGE = 500;
export const INTERNATIONAL_MARKUP = 400;
// Western Europe: one fixed price (the courier charges about £13–£14 there).
// Other countries: the courier's price for the address plus the markup.
const WEST = ["FR", "BE", "NL", "DE", "ES", "IT", "PT"];
export const WEST_PRICE = 1799;
export const flatInternational = (country: string) => (WEST.includes(country) ? WEST_PRICE : null);

export const countries: { code: string; name: string }[] = [
  { code: "GB", name: "United Kingdom" },
  { code: "IE", name: "Ireland" },
  { code: "FR", name: "France" },
  { code: "BE", name: "Belgium" },
  { code: "NL", name: "Netherlands" },
  { code: "DE", name: "Germany" },
  { code: "LU", name: "Luxembourg" },
  { code: "ES", name: "Spain" },
  { code: "PT", name: "Portugal" },
  { code: "IT", name: "Italy" },
  { code: "MT", name: "Malta" },
  { code: "AT", name: "Austria" },
  { code: "CH", name: "Switzerland" },
  { code: "DK", name: "Denmark" },
  { code: "SE", name: "Sweden" },
  { code: "NO", name: "Norway" },
  { code: "FI", name: "Finland" },
  { code: "PL", name: "Poland" },
  { code: "CZ", name: "Czechia" },
  { code: "SK", name: "Slovakia" },
  { code: "HU", name: "Hungary" },
  { code: "SI", name: "Slovenia" },
  { code: "HR", name: "Croatia" },
  { code: "RO", name: "Romania" },
  { code: "BG", name: "Bulgaria" },
  { code: "GR", name: "Greece" },
  { code: "CY", name: "Cyprus" },
  { code: "EE", name: "Estonia" },
  { code: "LV", name: "Latvia" },
  { code: "LT", name: "Lithuania" },
];

export const countryName = (code: string | null | undefined) => countries.find((c) => c.code === code)?.name ?? "United Kingdom";
export const isCountry = (code: unknown): code is string => typeof code === "string" && countries.some((c) => c.code === code);

// A UK postcode, roughly (letters and numbers in the right places).
export function isUkPostcode(pc: string) {
  return /^[A-Z]{1,2}[0-9][A-Z0-9]? ?[0-9][A-Z]{2}$/i.test(pc.trim());
}

// Northern Ireland, the Scottish Highlands and islands, Scilly, Isle of Man
// and the Channel Islands: couriers charge more to reach these.
const REMOTE: [string, number?, number?][] = [
  ["BT"], ["HS"], ["ZE"], ["KW"], ["IV"], ["IM"], ["JE"], ["GY"],
  ["PA", 20, 49], ["PA", 60, 78],
  ["PH", 17, 26], ["PH", 30, 44], ["PH", 49, 50],
  ["AB", 31, 38], ["AB", 44, 56],
  ["KA", 27, 28], ["FK", 17, 21], ["TR", 21, 25],
];

export function isRemoteUk(pc: string) {
  const m = /^([A-Z]{1,2})([0-9]{1,2})/.exec(pc.trim().toUpperCase().replace(/\s+/g, ""));
  if (!m) return false;
  const area = m[1];
  const district = Number(m[2]);
  return REMOTE.some(([a, from, to]) => a === area && (from === undefined || (district >= from && district <= (to ?? from))));
}

// Our price for a Packlink quote: their price plus the markup, rounded up to .99.
export function internationalPrice(packlinkPence: number) {
  return Math.ceil((packlinkPence + INTERNATIONAL_MARKUP) / 100) * 100 - 1;
}
