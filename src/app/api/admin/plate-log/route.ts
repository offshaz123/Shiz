import { isAdmin } from "@/lib/auth";
import { logPlate } from "@/lib/plate-maker";

// Admin → Plate maker: notes each plate sent to the printer.
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const reg = String(b.reg ?? "").trim();
  if (!reg) return Response.json({ error: "No registration." }, { status: 400 });
  try {
    await logPlate({
      reg, kind: String(b.kind ?? ""), size: String(b.size ?? ""), orderRef: String(b.orderRef ?? ""),
      customer: String(b.customer ?? ""), address: String(b.address ?? ""), docs: b.docs === true, copies: Number(b.copies) || 1,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Logging a made plate failed", err);
    return Response.json({ error: "Couldn't save the record." }, { status: 500 });
  }
}
