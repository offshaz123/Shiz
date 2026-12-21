import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { deleteListing, listingStatuses, type ListingStatus, updateListing } from "@/lib/reg-listings";

// Admin → Sell & value: set a registration's website price, list it, mark it
// sold, hide or delete it.
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const id = Number(b.id);
  if (!Number.isInteger(id)) return Response.json({ error: "Unknown registration." }, { status: 400 });
  if (b.action === "delete") await deleteListing(id);
  else {
    const status = listingStatuses.includes(b.status) ? (b.status as ListingStatus) : undefined;
    let price: number | null | undefined;
    if (b.price !== undefined) {
      const pounds = Number(String(b.price).replace(/[£,\s]/g, ""));
      price = b.price === "" || b.price === null ? null : Number.isFinite(pounds) && pounds > 0 ? Math.round(pounds * 100) : undefined;
      if (price === undefined) return Response.json({ error: "Please type a price in pounds, e.g. 1500." }, { status: 400 });
    }
    if (status === "listed" && price === null) return Response.json({ error: "Set a website price before listing it." }, { status: 400 });
    await updateListing(id, { status, price });
  }
  revalidatePath("/private-plates");
  return Response.json({ ok: true });
}
