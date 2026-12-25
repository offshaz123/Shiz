import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { PlateMaker } from "@/components/PlateMaker";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { getOrder } from "@/lib/orders";
import { legalFontName, listMadePlates } from "@/lib/plate-maker";
import { sizeOf } from "@/lib/plates";
import { showFontOf } from "@/lib/show-fonts";

export const metadata: Metadata = { title: "Plate maker", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function PlateMakerPage(props: PageProps<"/admin/plate-maker">) {
  await requireAdmin();
  const sp = await props.searchParams;
  const str = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  // Opened from an order: that plate and the customer are filled in.
  const order = str("ref") ? await getOrder(str("ref")).catch(() => null) : null;
  const item = order?.items[Number(str("i")) || 0];
  const size = item ? sizeOf(item) : null;
  const q = str("q");
  const [fontName, made] = await Promise.all([legalFontName(), listMadePlates(q)]);
  return (
    <AdminShell active="maker">
      <h2 className="font-display text-2xl font-bold">Plate maker</h2>
      <p className="mb-4 text-sm text-muted">Type a plate, or open one from an order with &quot;Make plate&quot;. It prints at the real size in black only, so the same print works on white or yellow.</p>
      <PlateMaker
        key={`${order?.ref ?? ""}-${str("i")}`}
        fontName={fontName}
        start={{
          reg: item?.reg ?? "",
          w: size?.width ?? 520,
          h: size?.height ?? 111,
          kind: item?.type === "show" ? "show" : "legal",
          border: item?.border === "black",
          orderRef: order?.ref ?? "",
          font: item?.type === "show" && item.font ? showFontOf(item.font).name : "",
          customer: order?.customer_name ?? "",
          address: order ? [order.address1, order.town, order.postcode].filter(Boolean).join(", ") : "",
        }}
      />
      <h3 className="mt-8 font-display text-xl font-bold">Plates printed (your record)</h3>
      <p className="text-sm text-muted">Every plate sent to the printer from here, newest first.</p>
      <form className="mt-2 flex flex-wrap gap-2" action="/admin/plate-maker">
        <input name="q" defaultValue={q} placeholder="Find a plate, customer or order number" className="field h-10 w-full max-w-sm" />
        <button className="btn btn-white min-h-10 border border-line px-4 text-sm">Find</button>
        {q && <Link href="/admin/plate-maker" className="self-center text-sm underline">Show all</Link>}
      </form>
      <div className="mt-2 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="p-3">No.</th>
              <th className="p-3">Plate</th>
              <th className="p-3">Type</th>
              <th className="p-3">Size</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Documents</th>
              <th className="p-3">Order</th>
              <th className="p-3">Printed</th>
            </tr>
          </thead>
          <tbody>
            {made.length === 0 && (
              <tr>
                <td colSpan={8} className="p-3 text-muted">{q ? "Nothing found." : "Nothing printed from here yet."}</td>
              </tr>
            )}
            {made.map((m) => (
              <tr key={m.id} className="border-b border-line align-top last:border-0">
                <td className="p-3 tabular-nums">{m.id}</td>
                <td className="p-3 font-bold">{m.reg}{m.copies > 1 && <span className="font-normal text-muted"> × {m.copies}</span>}</td>
                <td className="p-3">{m.kind === "show" ? "Show plate" : "Road legal"}</td>
                <td className="p-3">{m.size}</td>
                <td className="p-3">{m.customer ?? "-"}{m.address && <span className="block text-xs text-muted">{m.address}</span>}</td>
                <td className="p-3">{m.kind === "show" ? "Not needed" : m.docs_seen ? "✓ Seen" : "Not ticked"}</td>
                <td className="p-3">{m.order_ref ? <Link className="underline" href={`/admin/orders/${m.order_ref}`}>{m.order_ref}</Link> : "Typed in"}</td>
                <td className="p-3">{fmtDateTime(m.made_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
