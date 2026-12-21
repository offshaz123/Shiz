import { execute, isDbConfigured, query } from "./db";

// Sell & Value: a customer with an account types their private registration
// on /private-plates, sets their own price and it goes on /private-plates straight
// away. They change the price, mark it sold or take it down from My Account →
// My Plates for Sale. The shop sees everything in Admin → Sell & value and can
// hide anything. Buyers enquire through the shop, never directly with the seller.

export type ListingStatus = "pending" | "listed" | "sold" | "hidden";
export const listingStatuses: ListingStatus[] = ["pending", "listed", "sold", "hidden"];

export type Listing = {
  id: number;
  reg: string;
  wants: "sell" | "value";
  asking: number | null; // pence, what the seller hopes for
  price: number | null; // pence, the price shown on the website
  held_on: "vehicle" | "certificate";
  name: string;
  email: string;
  phone: string | null;
  notes: string | null;
  status: ListingStatus;
  user_id: number | null;
  created_at: Date;
};

export const MAX_LISTINGS_PER_ACCOUNT = 20;

// A customer lists a plate at their own price. It's on the website at once.
export async function addListing(l: Pick<Listing, "reg" | "price" | "held_on" | "name" | "email" | "phone" | "notes"> & { user_id: number }) {
  // Listing the same registration again just updates their listing.
  const mine = await query<{ id: number }>("SELECT id FROM plate_listings WHERE reg = ? AND user_id = ? AND status IN ('listed', 'hidden', 'pending') LIMIT 1", [
    l.reg,
    l.user_id,
  ]);
  if (mine[0]) {
    await execute("UPDATE plate_listings SET price = ?, held_on = ?, phone = ?, notes = ?, status = 'listed' WHERE id = ? AND status <> 'hidden'", [
      l.price, l.held_on, l.phone, l.notes, mine[0].id,
    ]);
    return { id: mine[0].id, isNew: false };
  }
  const count = await query<{ n: number }>("SELECT COUNT(*) AS n FROM plate_listings WHERE user_id = ? AND status = 'listed'", [l.user_id]);
  if (Number(count[0]?.n ?? 0) >= MAX_LISTINGS_PER_ACCOUNT) throw new Error("too many");
  const res = await execute(
    "INSERT INTO plate_listings (reg, wants, asking, price, held_on, name, email, phone, notes, status, user_id) VALUES (?, 'sell', ?, ?, ?, ?, ?, ?, ?, 'listed', ?)",
    [l.reg, l.price, l.price, l.held_on, l.name, l.email, l.phone, l.notes, l.user_id],
  );
  return { id: res.insertId, isNew: true };
}

// Someone else already has this registration up for sale.
export async function listedByOther(reg: string, userId: number) {
  const rows = await query("SELECT 1 FROM plate_listings WHERE reg = ? AND status = 'listed' AND (user_id IS NULL OR user_id <> ?) LIMIT 1", [reg, userId]);
  return rows.length > 0;
}

// A customer's own plates (My Account → My Plates for Sale). "pending" here
// means they took it down; it stays in their list so they can put it back up.
export async function listForUser(userId: number) {
  return query<Listing>("SELECT * FROM plate_listings WHERE user_id = ? AND status IN ('listed', 'sold', 'pending') ORDER BY created_at DESC", [userId]);
}

// The seller changes their price, marks it sold, takes it down or relists it.
// Only their own, and never one the shop has hidden.
export async function updateOwnListing(userId: number, id: number, change: { price?: number; status?: "listed" | "sold" | "pending" }) {
  if (change.price !== undefined)
    await execute("UPDATE plate_listings SET price = ? WHERE id = ? AND user_id = ? AND status <> 'hidden'", [change.price, id, userId]);
  if (change.status)
    await execute("UPDATE plate_listings SET status = ? WHERE id = ? AND user_id = ? AND status <> 'hidden'", [change.status, id, userId]);
}

export async function listAllListings() {
  return query<Listing>("SELECT * FROM plate_listings ORDER BY FIELD(status, 'pending', 'listed', 'sold', 'hidden'), created_at DESC LIMIT 500");
}

// What the public sees: only the registration and the shop's price.
export async function listPublicListings(): Promise<{ id: number; reg: string; price: number }[]> {
  if (!isDbConfigured()) return [];
  try {
    return await query<{ id: number; reg: string; price: number }>(
      "SELECT id, reg, price FROM plate_listings WHERE status = 'listed' AND price IS NOT NULL ORDER BY price ASC LIMIT 200",
    );
  } catch (err) {
    console.error("Loading plate listings failed", err);
    return [];
  }
}

export async function updateListing(id: number, change: { status?: ListingStatus; price?: number | null }) {
  if (change.status) await execute("UPDATE plate_listings SET status = ? WHERE id = ?", [change.status, id]);
  if (change.price !== undefined) await execute("UPDATE plate_listings SET price = ? WHERE id = ?", [change.price, id]);
}

export async function deleteListing(id: number) {
  await execute("DELETE FROM plate_listings WHERE id = ?", [id]);
}
