import { execute, isDbConfigured, query } from "./db";
import { reviewRequestEmail } from "./emails";
import { sendMail } from "./mail";
import { type CartItem, sanitiseItem, unitPrice } from "./plates";
import { claimReviewRequests, releaseReviewRequest } from "./reviews";

// Admin → Baskets: people who typed their email at checkout and left.
export type LeftBasket = {
  id: number;
  email: string;
  name: string | null;
  phone: string | null;
  items: CartItem[];
  value: number;
  created_at: Date;
  reminders: number;
  stopped: boolean;
  ordered: boolean;
};

export async function listLeftBaskets(): Promise<LeftBasket[]> {
  const rows = await query<{
    id: number; email: string; name: string | null; phone: string | null; items: string; created_at: Date;
    r1: Date | null; r2: Date | null; r3: Date | null; stopped_at: Date | null; ordered: number;
  }>(
    `SELECT l.id, l.email, l.name, l.phone, l.items, l.created_at, l.reminded_at AS r1, l.reminded2_at AS r2, l.reminded3_at AS r3, l.stopped_at,
       EXISTS (SELECT 1 FROM orders o WHERE LOWER(o.email) = l.email COLLATE utf8mb4_unicode_ci AND o.created_at > l.created_at - INTERVAL 1 HOUR
               AND o.status IN ('paid', 'in_production', 'dispatched')) AS ordered
     FROM checkout_leads l WHERE l.created_at > NOW() - INTERVAL 30 DAY ORDER BY l.created_at DESC LIMIT 200`,
  );
  return rows.map((r) => {
    let items: CartItem[] = [];
    try {
      items = (JSON.parse(r.items) as unknown[]).map(sanitiseItem).filter((i): i is CartItem => i !== null);
    } catch {}
    return {
      id: r.id, email: r.email, name: r.name, phone: r.phone, items,
      value: items.reduce((n, i) => n + unitPrice(i) * i.qty, 0),
      created_at: r.created_at,
      reminders: [r.r1, r.r2, r.r3].filter(Boolean).length,
      stopped: !!r.stopped_at,
      ordered: !!r.ordered,
    };
  });
}

// Order notes and tags (Admin → order page and the board). Only the shop sees them.
export const ORDER_TAGS = ["Urgent", "Gift", "Trade", "Check spacing", "Waiting on customer", "Remake"] as const;
export async function orderNotes(refs: string[]) {
  const map = new Map<string, { note: string; tags: string[]; customerNote: string }>();
  if (!refs.length) return map;
  try {
    const rows = await query<{ ref: string; admin_note: string | null; admin_tags: string | null; customer_note: string | null }>(
      `SELECT ref, admin_note, admin_tags, customer_note FROM orders WHERE ref IN (${refs.map(() => "?").join(",")})`,
      refs,
    );
    for (const r of rows) map.set(r.ref, { note: r.admin_note ?? "", tags: (r.admin_tags ?? "").split(",").filter(Boolean), customerNote: r.customer_note ?? "" });
  } catch (err) {
    console.error("Reading order notes failed", err);
  }
  return map;
}
export async function saveOrderNote(ref: string, note: string, tags: string[]) {
  const clean = tags.filter((t) => (ORDER_TAGS as readonly string[]).includes(t));
  await execute("UPDATE orders SET admin_note = ?, admin_tags = ? WHERE ref = ?", [note.trim().slice(0, 2000) || null, clean.join(",") || null, ref]);
}

// A review request, once, a few days after the parcel arrived. Nobody is asked
// twice in a month (the same list as Admin → Reviews uses).
export async function sendDueReviewRequests() {
  if (!isDbConfigured()) return;
  const due = await query<{ email: string; customer_name: string }>(
    `SELECT LOWER(o.email) AS email, MAX(o.customer_name) AS customer_name FROM orders o
     WHERE o.status = 'dispatched' AND o.delivered_at IS NOT NULL
       AND o.delivered_at < NOW() - INTERVAL 3 DAY AND o.delivered_at > NOW() - INTERVAL 10 DAY
       AND NOT EXISTS (SELECT 1 FROM review_requests r WHERE r.email = LOWER(o.email) COLLATE utf8mb4_unicode_ci)
     GROUP BY LOWER(o.email) LIMIT 5`,
  );
  const fresh = await claimReviewRequests(due.map((d) => ({ email: d.email, name: d.customer_name.slice(0, 80) })));
  for (const p of fresh) {
    try {
      await sendMail({ to: p.email, ...reviewRequestEmail(p.name) });
    } catch (err) {
      console.error("Automatic review request failed", err);
      await releaseReviewRequest(p.email).catch(() => {});
    }
  }
}
