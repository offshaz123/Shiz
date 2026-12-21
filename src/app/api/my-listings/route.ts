import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { updateOwnListing } from "@/lib/reg-listings";
import { parsePrice } from "@/lib/plate-value";

// My Account → My Plates for Sale: change the price, mark sold, take down or relist.
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const id = Number(b.id);
  if (!Number.isInteger(id)) return Response.json({ error: "Unknown plate." }, { status: 400 });
  if (b.price !== undefined) {
    const price = parsePrice(b.price);
    if (!price) return Response.json({ error: "Please type a price from £50." }, { status: 400 });
    await updateOwnListing(user.id, id, { price });
  }
  const status = ({ list: "listed", sold: "sold", remove: "pending" } as const)[b.action as "list" | "sold" | "remove"];
  if (status) await updateOwnListing(user.id, id, { status });
  revalidatePath("/private-plates");
  return Response.json({ ok: true });
}
