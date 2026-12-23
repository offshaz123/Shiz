import { isAdmin } from "@/lib/auth";
import { attachDocument } from "@/lib/orders";

// Admin → Documents: put an upload that matched no order onto an order.
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const ref = String(b.ref ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
  const ids: number[] = (Array.isArray(b.ids) ? b.ids : []).map(Number).filter((n: number) => Number.isInteger(n) && n > 0).slice(0, 10);
  if (!ref || !ids.length) return Response.json({ error: "Type the order number." }, { status: 400 });
  try {
    for (const id of ids) if (!(await attachDocument(id, ref))) return Response.json({ error: `No order has the number ${ref}.` }, { status: 404 });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Attaching a document failed", err);
    return Response.json({ error: "Couldn't attach. Please try again." }, { status: 500 });
  }
}
