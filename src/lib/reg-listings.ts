import { execute, isDbConfigured, query } from "./db";

// Sell & value: someone types their private registration on /sell-plate,
// asks to sell it or just for a valuation, and it lands in Admin → Sell &
// value as "pending". The shop values it, sets the website price and presses
// "List on website": only then does it show on /private-plates. Buyers enquire
// through the shop, never directly with the seller.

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
  created_at: Date;
};

export async function addListing(l: Pick<Listing, "reg" | "wants" | "asking" | "held_on" | "name" | "email" | "phone" | "notes">) {
  // The same registration sent again while it's still waiting just updates it.
  const open = await query<{ id: number }>("SELECT id FROM plate_listings WHERE reg = ? AND status = 'pending' LIMIT 1", [l.reg]);
  if (open[0]) {
    await execute("UPDATE plate_listings SET wants = ?, asking = ?, held_on = ?, name = ?, email = ?, phone = ?, notes = ? WHERE id = ?", [
      l.wants, l.asking, l.held_on, l.name, l.email, l.phone, l.notes, open[0].id,
    ]);
    return open[0].id;
  }
  const res = await execute(
    "INSERT INTO plate_listings (reg, wants, asking, held_on, name, email, phone, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [l.reg, l.wants, l.asking, l.held_on, l.name, l.email, l.phone, l.notes],
  );
  return res.insertId;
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
