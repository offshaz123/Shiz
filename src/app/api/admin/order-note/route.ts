import { saveOrderNote } from "@/lib/admin-extra";
import { isAdmin } from "@/lib/auth";

// Admin → order page: the shop's own note and tags on an order.
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const ref = String(b.ref ?? "");
  if (!/^[A-Z0-9-]{4,30}$/i.test(ref)) return Response.json({ error: "Order not found" }, { status: 404 });
  try {
    await saveOrderNote(ref, String(b.note ?? ""), Array.isArray(b.tags) ? b.tags.map(String) : []);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Saving an order note failed", err);
    return Response.json({ error: "Couldn't save. Please try again." }, { status: 500 });
  }
}
