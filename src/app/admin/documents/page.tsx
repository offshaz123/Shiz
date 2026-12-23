import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { AttachDocs } from "@/components/AttachDocs";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { type DocRow, docsLabels, healLooseDocuments, listAllDocuments } from "@/lib/orders";

export const metadata: Metadata = { title: "Documents", robots: { index: false } };
export const dynamic = "force-dynamic";

const kindName = (k: string) => (k === "entitlement" ? "Proof of entitlement (V5C etc.)" : k === "identity" ? "ID" : "Document");
const regs = (json: string | null) => {
  try {
    return (JSON.parse(json ?? "[]") as { reg?: string; type?: string }[]).filter((i) => i.type !== "show").map((i) => i.reg).join(", ");
  } catch {
    return "";
  }
};

function Files({ docs }: { docs: DocRow[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {docs.map((d) => (
        <li key={d.id}>
          <a href={`/api/admin/documents/${d.id}`} target="_blank" rel="noreferrer" className="block rounded-lg border border-line bg-surface px-3 py-2 text-sm hover:border-[#b8901f]">
            <strong>📄 {kindName(d.kind)}</strong>
            <span className="block text-xs text-muted">Sent {fmtDateTime(d.created_at)} · tap to open</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default async function DocumentsPage(props: PageProps<"/admin/documents">) {
  await requireAdmin();
  const sp = await props.searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  let rows: DocRow[] = [];
  let failed = false;
  try {
    await healLooseDocuments().catch((err) => console.error("Matching loose documents failed", err));
    rows = await listAllDocuments(q);
  } catch (err) {
    console.error("Listing documents failed", err);
    failed = true;
  }
  // Loose uploads (no order matched), grouped by what was typed; the rest by order.
  const loose = new Map<string, DocRow[]>();
  const byOrder = new Map<number, DocRow[]>();
  for (const d of rows) {
    if (d.ref) byOrder.set(d.order_id, [...(byOrder.get(d.order_id) ?? []), d]);
    else {
      const key = `${d.ref_typed ?? ""}|${d.email_typed ?? ""}`;
      loose.set(key, [...(loose.get(key) ?? []), d]);
    }
  }
  return (
    <AdminShell active="documents">
      <h2 className="font-display text-2xl font-bold">Documents</h2>
      <p className="text-sm text-muted">
        Every document customers have sent, newest first. Keep these as your proof for each road-legal order. {rows.length} file{rows.length === 1 ? "" : "s"} shown.
      </p>
      <form className="mt-4 flex gap-2" action="/admin/documents">
        <input name="q" defaultValue={q} className="field h-11 flex-1" placeholder="Search by order number, name, email or registration" aria-label="Search documents" />
        <button className="btn btn-white min-h-11 px-5">Search</button>
      </form>
      {failed && <p role="alert" className="mt-4 rounded-xl border-2 border-[#b42318] bg-[#fdecec] p-3 text-sm font-semibold text-[#7a1a12]">⚠ The documents couldn&apos;t be loaded. Please refresh.</p>}

      {loose.size > 0 && (
        <section className="mt-6 rounded-2xl border-2 border-[#b42318] bg-[#fdecec] p-4">
          <h3 className="font-display text-xl font-bold text-[#7a1a12]">⚠ No order matched ({loose.size})</h3>
          <p className="text-sm text-[#7a1a12]">The customer typed an order number we don&apos;t have. Open the files, find the right order, and attach them.</p>
          <ul className="mt-3 space-y-3">
            {[...loose.values()].map((docs) => (
              <li key={docs[0].id} className="rounded-xl border border-line bg-white p-3">
                <p className="text-sm">
                  They typed order number <strong>{docs[0].ref_typed || "(nothing)"}</strong> and email <strong>{docs[0].email_typed || "(nothing)"}</strong>
                </p>
                <Files docs={docs} />
                <AttachDocs ids={docs.map((d) => d.id)} typed={docs[0].ref_typed ?? ""} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <ul className="mt-6 space-y-3">
        {byOrder.size === 0 && !failed && <li className="rounded-2xl border border-line bg-white p-4 text-sm text-muted">No documents found.</li>}
        {[...byOrder.values()].map((docs) => {
          const d = docs[0];
          const otherEmail = docs.find((x) => x.email_typed && d.email && x.email_typed.toLowerCase() !== d.email.toLowerCase())?.email_typed;
          return (
            <li key={d.order_id} className="rounded-2xl border border-line bg-white p-4">
              <p className="flex flex-wrap items-center justify-between gap-2">
                <Link href={`/admin/orders/${d.ref}`} className="font-display text-lg font-bold underline">
                  Order {d.ref}
                </Link>
                <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold">{docsLabels[d.docs_status as keyof typeof docsLabels] ?? d.docs_status}</span>
              </p>
              <p className="text-sm text-muted">
                {d.customer_name} · {d.email}
                {regs(d.plates) ? ` · ${regs(d.plates)}` : ""}
              </p>
              {otherEmail && <p className="mt-1 text-sm font-semibold text-[#8a4a12]">⚠ Uploaded using a different email ({otherEmail}). Check it is the same customer.</p>}
              <Files docs={docs} />
            </li>
          );
        })}
      </ul>
    </AdminShell>
  );
}
