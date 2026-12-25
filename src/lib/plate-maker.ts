import { execute, query } from "./db";

// Admin → Plate maker: the shop's own road-legal font file, and a record of
// every plate printed.

const MAGIC = ["00010000", "4f54544f", "74727565", "774f4646", "774f4632"]; // ttf, otf, true, woff, woff2
export const isFontFile = (b: Buffer) => MAGIC.includes(b.subarray(0, 4).toString("hex"));

// Two fonts are kept: 1 is the car plate font, 2 is the motorbike plate font
// (motorbike characters are a different shape: 64mm tall but 44mm wide).
export type FontSlot = "car" | "bike";
const slotId = (slot: FontSlot) => (slot === "bike" ? 2 : 1);
export async function saveLegalFont(slot: FontSlot, name: string, data: Buffer) {
  await execute("REPLACE INTO plate_font (id, name, data) VALUES (?, ?, ?)", [slotId(slot), name.slice(0, 120), data]);
}
export async function legalFont(slot: FontSlot) {
  const rows = await query<{ name: string; data: Buffer }>("SELECT name, data FROM plate_font WHERE id = ?", [slotId(slot)]);
  return rows[0] ?? null;
}
export async function legalFontNames() {
  const rows = await query<{ id: number; name: string }>("SELECT id, name FROM plate_font WHERE id IN (1, 2)").catch(() => []);
  return { car: rows.find((r) => r.id === 1)?.name ?? null, bike: rows.find((r) => r.id === 2)?.name ?? null };
}

export type MadePlate = {
  id: number; reg: string; kind: string; size: string; order_ref: string | null; made_at: Date;
  customer: string | null; address: string | null; docs_seen: number; copies: number;
};
export async function logPlate(p: { reg: string; kind: string; size: string; orderRef: string; customer: string; address: string; docs: boolean; copies: number }) {
  await execute("INSERT INTO plates_made (reg, kind, size, side, order_ref, customer, address, docs_seen, copies) VALUES (?, ?, ?, '', ?, ?, ?, ?, ?)", [
    p.reg.slice(0, 20), p.kind.slice(0, 10), p.size.slice(0, 40), p.orderRef.slice(0, 30) || null,
    p.customer.slice(0, 120) || null, p.address.slice(0, 255) || null, p.docs ? 1 : 0, Math.min(Math.max(Math.round(p.copies) || 1, 1), 20),
  ]);
}
// Newest first; a search looks at the plate, the customer and the order number.
export async function listMadePlates(search = "") {
  const q = search.trim().slice(0, 60);
  const like = `%${q.replace(/[%_\\]/g, "")}%`;
  return query<MadePlate>(
    `SELECT id, reg, kind, size, order_ref, made_at, customer, address, docs_seen, copies FROM plates_made
     ${q ? "WHERE reg LIKE ? OR REPLACE(reg, ' ', '') LIKE ? OR customer LIKE ? OR order_ref LIKE ?" : ""}
     ORDER BY id DESC LIMIT 300`,
    q ? [like, like, like, like] : [],
  ).catch(() => []);
}
