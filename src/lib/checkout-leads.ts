import { randomBytes } from "node:crypto";
import { basketReminderEmail, checkoutLeadEmail } from "./emails";
import { execute, isDbConfigured, query } from "./db";
import { sendMail } from "./mail";
import { type CartItem, sanitiseItem } from "./plates";
import { site } from "./site";

// Checkout leavers: someone types their email at checkout, then leaves before
// pressing Pay. No order exists yet, so the normal reminder (which follows an
// unfinished payment) never reaches them. Their email and basket are noted
// here, and an hour later, if no order came from that email, they get one
// email with a link back to their plate.

export async function saveCheckoutLead(email: string, name: string, phone: string, rawItems: unknown[]) {
  const items = rawItems.map(sanitiseItem).filter((i): i is CartItem => i !== null).slice(0, 10);
  if (!items.length) return;
  const json = JSON.stringify(items);
  // One open lead per email a day: later visits just update the basket.
  const res = await execute(
    "UPDATE checkout_leads SET items = ?, name = ?, phone = ? WHERE email = ? AND reminded_at IS NULL AND created_at > NOW() - INTERVAL 1 DAY",
    [json, name || null, phone || null, email],
  );
  if (res.affectedRows === 0)
    await execute("INSERT INTO checkout_leads (email, name, phone, items) VALUES (?, ?, ?, ?)", [email, name || null, phone || null, json]);
}

export async function sendCheckoutLeadReminders() {
  if (!isDbConfigured()) return;
  const due = await query<{ id: number; email: string; name: string | null; items: string }>(
    `SELECT l.id, l.email, l.name, l.items FROM checkout_leads l
     WHERE l.reminded_at IS NULL
       AND l.created_at < NOW() - INTERVAL 1 HOUR
       AND l.created_at > NOW() - INTERVAL 1 DAY
       AND NOT EXISTS (SELECT 1 FROM orders o WHERE LOWER(o.email) = l.email COLLATE utf8mb4_unicode_ci AND o.created_at > l.created_at - INTERVAL 1 HOUR)
       AND NOT EXISTS (SELECT 1 FROM checkout_leads s WHERE s.email = l.email AND s.stopped_at IS NOT NULL)
     LIMIT 10`,
  );
  for (const lead of due) {
    // Marked first, so a slow send can never email anyone twice.
    const claimed = await execute("UPDATE checkout_leads SET reminded_at = NOW() WHERE id = ? AND reminded_at IS NULL", [lead.id]);
    if (claimed.affectedRows !== 1) continue;
    try {
      const items = JSON.parse(lead.items) as CartItem[];
      if (!items.length) continue;
      // The link brings their basket back with the offer for 24 hours.
      const token = randomBytes(16).toString("hex");
      await execute("UPDATE checkout_leads SET offer_token = ?, offer_until = NOW() + INTERVAL 24 HOUR WHERE id = ?", [token, lead.id]);
      const mail = checkoutLeadEmail(lead.name, items, `${site.url}/basket?comeback=${token}`, `${site.url}/api/comeback?stop=${token}`);
      await sendMail({ to: lead.email, subject: mail.subject, text: mail.text, html: mail.html });
    } catch (err) {
      console.error("Checkout leaver reminder failed", err);
    }
  }
}

// Two more reminders, a day and three days after they left, unless they
// ordered or pressed "stop these". They bring the basket back, without the
// 24-hour offer from the first email (that has ended by then).
export async function sendLaterBasketReminders() {
  if (!isDbConfigured()) return;
  for (const [n, column, after, before] of [
    [2, "reminded2_at", "1 DAY", "2 DAY"],
    [3, "reminded3_at", "3 DAY", "5 DAY"],
  ] as const) {
    const due = await query<{ id: number; email: string; name: string | null; items: string; token: string }>(
      `SELECT l.id, l.email, l.name, l.items, l.offer_token AS token FROM checkout_leads l
       WHERE l.reminded_at IS NOT NULL AND l.offer_token IS NOT NULL AND l.${column} IS NULL
         AND l.stopped_at IS NULL AND l.offer_used_at IS NULL
         AND l.created_at < NOW() - INTERVAL ${after}
         AND l.created_at > NOW() - INTERVAL ${before}
         AND NOT EXISTS (SELECT 1 FROM orders o WHERE LOWER(o.email) = l.email COLLATE utf8mb4_unicode_ci AND o.created_at > l.created_at - INTERVAL 1 HOUR)
         AND NOT EXISTS (SELECT 1 FROM checkout_leads s WHERE s.email = l.email AND s.stopped_at IS NOT NULL)
       LIMIT 10`,
    );
    for (const lead of due) {
      const claimed = await execute(`UPDATE checkout_leads SET ${column} = NOW() WHERE id = ? AND ${column} IS NULL`, [lead.id]);
      if (claimed.affectedRows !== 1) continue;
      try {
        const items = (JSON.parse(lead.items) as unknown[]).map(sanitiseItem).filter((i): i is CartItem => i !== null);
        if (!items.length) continue;
        const mail = basketReminderEmail(lead.name, items, `${site.url}/basket?comeback=${lead.token}`, `${site.url}/api/comeback?stop=${lead.token}`, n === 3);
        await sendMail({ to: lead.email, subject: mail.subject, text: mail.text, html: mail.html });
      } catch (err) {
        console.error("Basket reminder failed", err);
      }
    }
  }
}

// "Stop these reminders": no more emails about this basket, or any later one
// from the same address.
export async function stopReminders(token: string) {
  if (!/^[a-f0-9]{32}$/.test(token)) return false;
  const res = await execute("UPDATE checkout_leads SET stopped_at = COALESCE(stopped_at, NOW()) WHERE offer_token = ?", [token]);
  return res.affectedRows > 0;
}

// The basket and offer behind a reminder link, while the offer is still open.
export async function getComeback(token: string) {
  if (!/^[a-f0-9]{32}$/.test(token)) return null;
  // The basket comes back for a week; the offer only while it is open.
  const rows = await query<{ items: string; email: string; until: Date; open: number }>(
    "SELECT items, email, offer_until AS until, offer_until > NOW() AS open FROM checkout_leads WHERE offer_token = ? AND created_at > NOW() - INTERVAL 7 DAY AND offer_used_at IS NULL",
    [token],
  );
  if (!rows[0]) return null;
  let items: CartItem[] = [];
  try {
    const raw = JSON.parse(rows[0].items);
    items = Array.isArray(raw) ? raw.map(sanitiseItem).filter((i): i is CartItem => i !== null && !i.freePlate) : [];
  } catch {}
  return { items, email: rows[0].email, until: rows[0].open ? rows[0].until : null };
}

// Uses the offer for an order: only once, only in time, and only for the
// email it was sent to. True when this order gets it.
export async function claimComeback(token: string, email: string) {
  if (!/^[a-f0-9]{32}$/.test(token)) return false;
  const res = await execute(
    "UPDATE checkout_leads SET offer_used_at = NOW() WHERE offer_token = ? AND offer_until > NOW() AND offer_used_at IS NULL AND LOWER(email) = ?",
    [token, email.trim().toLowerCase()],
  );
  return res.affectedRows === 1;
}
