import { AdminShell } from "@/components/AdminShell";
import { ListingManager } from "@/components/ListingManager";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { listAllListings } from "@/lib/reg-listings";
import { money } from "@/lib/plates";

export const metadata = { title: "Sell & value" };

export default async function ListingsPage() {
  await requireAdmin();
  const rows = await listAllListings();
  return (
    <AdminShell active="listings">
      <ListingManager
        rows={rows.map((r) => ({
          id: r.id,
          reg: r.reg,
          wants: r.wants,
          asking: r.asking ? money(r.asking) : "",
          price: r.price ? String(r.price / 100) : "",
          heldOn: r.held_on === "certificate" ? "a retention certificate" : "a vehicle",
          name: r.name,
          email: r.email,
          phone: r.phone ?? "",
          notes: r.notes ?? "",
          status: r.status,
          date: fmtDateTime(r.created_at),
        }))}
      />
    </AdminShell>
  );
}
