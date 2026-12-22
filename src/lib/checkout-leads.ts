import { designLink } from "./design-link";
import { checkoutLeadEmail } from "./emails";
import { execute, isDbConfigured, query } from "./db";
import { sendMail } from "./mail";
import { type CartItem, sanitiseItem } from "./plates";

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
     LIMIT 10`,
  );
  for (const lead of due) {
    // Marked first, so a slow send can never email anyone twice.
    const claimed = await execute("UPDATE checkout_leads SET reminded_at = NOW() WHERE id = ? AND reminded_at IS NULL", [lead.id]);
    if (claimed.affectedRows !== 1) continue;
    try {
      const items = JSON.parse(lead.items) as CartItem[];
      if (!items.length) continue;
      const mail = checkoutLeadEmail(lead.name, items, designLink(items[0]));
      await sendMail({ to: lead.email, subject: mail.subject, text: mail.text, html: mail.html });
    } catch (err) {
      console.error("Checkout leaver reminder failed", err);
    }
  }
}
