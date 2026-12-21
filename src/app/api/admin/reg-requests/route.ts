import { isAdmin } from "@/lib/auth";
import { type RegRequestStatus, deleteRegRequest, regRequestStatuses, setRegRequestStatus } from "@/lib/reg-requests";

// Admin → Sell & value → Price requests: move a request along or delete it.
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const id = Number(b.id);
  if (!Number.isInteger(id)) return Response.json({ error: "Unknown request." }, { status: 400 });
  if (b.action === "delete") await deleteRegRequest(id);
  else if (regRequestStatuses.includes(b.status)) await setRegRequestStatus(id, b.status as RegRequestStatus);
  else return Response.json({ error: "Unknown status." }, { status: 400 });
  return Response.json({ ok: true });
}
