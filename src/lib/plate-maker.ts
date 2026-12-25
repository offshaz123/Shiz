import { execute, query } from "./db";

// Admin → Plate maker: the shop's own road-legal font file, and a record of
// every plate printed.

const MAGIC = ["00010000", "4f54544f", "74727565", "774f4646", "774f4632"]; // ttf, otf, true, woff, woff2
export const isFontFile = (b: Buffer) => MAGIC.includes(b.subarray(0, 4).toString("hex"));

export async function saveLegalFont(name: string, data: Buffer) {
  await execute("REPLACE INTO plate_font (id, name, data) VALUES (1, ?, ?)", [name.slice(0, 120), data]);
}
export async function legalFont() {
  const rows = await query<{ name: string; data: Buffer }>("SELECT name, data FROM plate_font WHERE id = 1");
  return rows[0] ?? null;
}
export async function legalFontName() {
  const rows = await query<{ name: string }>("SELECT name FROM plate_font WHERE id = 1").catch(() => []);
  return rows[0]?.name ?? null;
}

export type MadePlate = { id: number; reg: string; kind: string; size: string; side: string; order_ref: string | null; made_at: Date };
export async function logPlate(p: { reg: string; kind: string; size: string; side: string; orderRef: string }) {
  await execute("INSERT INTO plates_made (reg, kind, size, side, order_ref) VALUES (?, ?, ?, ?, ?)", [
    p.reg.slice(0, 20), p.kind.slice(0, 10), p.size.slice(0, 40), p.side.slice(0, 10), p.orderRef.slice(0, 30) || null,
  ]);
}
export async function listMadePlates() {
  return query<MadePlate>("SELECT id, reg, kind, size, side, order_ref, made_at FROM plates_made ORDER BY id DESC LIMIT 200").catch(() => []);
}
