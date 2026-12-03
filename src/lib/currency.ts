/**
 * Showing British prices to American visitors.
 *
 * Shaz Marketing Group sells in pounds. Every price on the site, every
 * invoice and every contract is in pounds, and that is not changing —
 * so this is not a second price list, it is the same price shown in a
 * currency an American can judge at a glance.
 *
 * That distinction decides everything else here. A second price list
 * would need Walid to set dollar prices, and inventing them was not an
 * option: a made-up dollar figure is a number we would have to honour.
 * A conversion is honest as long as it says what it is, so the rate is
 * printed next to the prices and the page says billing happens in
 * pounds. Nobody is quoted a number we cannot stand behind.
 *
 * The rate is a constant rather than a live feed. Three reasons: a
 * marketing site should not take a dependency on an exchange-rate API
 * that can be down when a prospect is reading the page; a price that
 * moves while somebody is looking at it reads as a trick; and a figure
 * that changes hourly is impossible to quote on the phone. It is a
 * guide price, rounded, and it says so.
 *
 * When Walid sets real dollar prices, this file is where they replace
 * the conversion — the toggle and everything reading it stay as they
 * are.
 */

export type Currency = "GBP" | "USD";

export const CURRENCIES: Record<Currency, { symbol: string; code: string; name: string }> = {
  GBP: { symbol: "£", code: "GBP", name: "Pounds" },
  USD: { symbol: "$", code: "USD", name: "Dollars" },
};

/**
 * Pounds to dollars.
 *
 * Deliberately a round, slightly conservative number rather than the
 * market rate to four decimal places. It is used to show an American
 * roughly what a plan costs, and a figure like 1.2847 implies a
 * precision that a guide price does not have.
 *
 * Worth revisiting if sterling moves a long way. The page tells the
 * reader the rate it used, so a stale one is visible rather than
 * silently wrong.
 */
export const USD_PER_GBP = 1.3;

/** When the rate above was last looked at, shown on the page. */
export const RATE_SET_ON = "December 2026";

/**
 * Rounds a converted price to something a person would actually write.
 *
 * £499 at 1.3 is $648.70, which looks like the output of a spreadsheet
 * rather than a price. Prices in this range are quoted to the nearest
 * ten below a thousand and the nearest fifty above it, which is how
 * they would be written if they had been set in dollars to begin with.
 */
function tidy(amount: number): number {
  if (amount < 100) return Math.round(amount / 5) * 5;
  if (amount < 1000) return Math.round(amount / 10) * 10;
  return Math.round(amount / 50) * 50;
}

export function toUsd(pounds: number): number {
  return tidy(pounds * USD_PER_GBP);
}

/** 1234 -> "1,234" */
function withCommas(amount: number): string {
  return amount.toLocaleString("en-GB");
}

/**
 * Rewrites every pound amount in a piece of text into dollars.
 *
 * Works on the text rather than on a number because prices live inside
 * sentences all over this site — "From £499", "between £10 and £30 a
 * month", "if your click spend goes past £3,000". Rewriting the
 * sentences keeps one copy of the words instead of two that drift.
 *
 * Returns the text unchanged for GBP, so every caller can hand its
 * text through this and nothing special happens in the normal case.
 */
export function inCurrency(text: string, currency: Currency): string {
  if (currency === "GBP") return text;
  return text.replace(/£([\d,]+(?:\.\d+)?)/g, (whole, digits: string) => {
    const pounds = Number(digits.replace(/,/g, ""));
    if (!Number.isFinite(pounds)) return whole;
    return `$${withCommas(toUsd(pounds))}`;
  });
}

/**
 * Which currency to show somebody before they have chosen.
 *
 * From the country the CDN reports, which is a guess and is treated as
 * one: the switch is always visible and a choice always wins. Canada
 * sees dollars because a Canadian reading a pound price has the same
 * problem an American does, and the page says the figure is a guide.
 */
export function currencyForCountry(country: string | null | undefined): Currency {
  if (!country) return "GBP";
  return ["US", "CA", "PR", "GU", "VI"].includes(country.toUpperCase()) ? "USD" : "GBP";
}
