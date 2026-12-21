import { execute, query } from "./db";

// "Find my reg": a customer types the registration (or word) they want on
// /private-plates and asks for the price. The shop checks it, sends the
// price, and buys it for them once they've paid. Nothing is shown publicly.

export type RegRequestStatus = "new" | "quoted" | "bought" | "closed";
export const regRequestStatuses: RegRequestStatus[] = ["new", "quoted", "bought", "closed"];

export type RegRequest = {
  id: number;
  reg: string;
  name: string;
  email: string;
  phone: string | null;
  budget: string | null;
  notes: string | null;
  status: RegRequestStatus;
  created_at: Date;
};

export async function addRegRequest(r: Pick<RegRequest, "reg" | "name" | "email" | "phone" | "budget" | "notes">) {
  // The same person asking for the same reg again just updates their request.
  const open = await query<{ id: number }>(
    "SELECT id FROM reg_requests WHERE reg = ? AND email = ? AND status IN ('new', 'quoted') LIMIT 1",
    [r.reg, r.email],
  );
  if (open[0]) {
    await execute("UPDATE reg_requests SET name = ?, phone = ?, budget = ?, notes = ? WHERE id = ?", [r.name, r.phone, r.budget, r.notes, open[0].id]);
    return { id: open[0].id, isNew: false };
  }
  const res = await execute("INSERT INTO reg_requests (reg, name, email, phone, budget, notes) VALUES (?, ?, ?, ?, ?, ?)", [
    r.reg, r.name, r.email, r.phone, r.budget, r.notes,
  ]);
  return { id: res.insertId, isNew: true };
}

export async function listRegRequests() {
  return query<RegRequest>("SELECT * FROM reg_requests ORDER BY FIELD(status, 'new', 'quoted', 'bought', 'closed'), created_at DESC LIMIT 300");
}

export async function setRegRequestStatus(id: number, status: RegRequestStatus) {
  await execute("UPDATE reg_requests SET status = ? WHERE id = ?", [status, id]);
}

export async function deleteRegRequest(id: number) {
  await execute("DELETE FROM reg_requests WHERE id = ?", [id]);
}
