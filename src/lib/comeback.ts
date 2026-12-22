// The reminder email's offer, remembered in the browser until it runs out:
// the basket page saves it, the checkout shows it and sends it with the order.
// The server checks it again (lib/checkout-leads claimComeback).
const KEY = "platedup-comeback";

export type Comeback = { t: string; until: string; emailHint: string };

export function readComeback(): Comeback | null {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) ?? "null") as Comeback | null;
    if (!c || typeof c.t !== "string" || Date.parse(c.until) < Date.now()) return null;
    return c;
  } catch {
    return null;
  }
}

export function saveComeback(c: Comeback) {
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {}
}

export function clearComeback() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}
