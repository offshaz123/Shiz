import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { PlateMaker } from "@/components/PlateMaker";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { showFontOf } from "@/lib/show-fonts";
import { getOrder } from "@/lib/orders";
import { legalFontName, listMadePlates } from "@/lib/plate-maker";

export const metadata: Metadata = { title: "Plate maker", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function PlateMakerPage(props: PageProps<"/admin/plate-maker">) {
  await requireAdmin();
  const sp = await props.searchParams;
  const str = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  // Opened from an order: that plate is filled in.
  const order = str("ref") ? await getOrder(str("ref")).catch(() => null) : null;
  const item = order?.items[Number(str("i")) || 0];
  const side = str("side") === "front" ? "front" : "rear";
  const [fontName, made] = await Promise.all([legalFontName(), listMadePlates()]);
  return (
    <AdminShell active="maker">
      <h2 className="font-display text-2xl font-bold">Plate maker</h2>
      <p className="mb-4 text-sm text-muted">Type a plate, or open one from an order with &quot;Make plate&quot;. It prints at the real size in black only.</p>
      <PlateMaker
        key={`${order?.ref ?? ""}-${str("i")}-${side}`}
        fontName={fontName}
        start={{
          reg: item?.reg ?? "",
          size: item?.size ?? "standard",
          kind: item?.type === "show" ? "show" : "legal",
          border: item?.border === "black",
          side,
          orderRef: order?.ref ?? "",
          font: item?.type === "show" && item.font ? showFontOf(item.font).name : "",
        }}
      />
      <h3 className="mt-8 font-display text-xl font-bold">Plates printed</h3>
      <p className="text-sm text-muted">Every plate sent to the printer from here, newest first.</p>
      <div className="mt-2 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="p-3">No.</th>
              <th className="p-3">Plate</th>
              <th className="p-3">Type</th>
              <th className="p-3">Size</th>
              <th className="p-3">Order</th>
              <th className="p-3">Printed</th>
            </tr>
          </thead>
          <tbody>
            {made.length === 0 && (
              <tr>
                <td colSpan={6} className="p-3 text-muted">Nothing printed from here yet.</td>
              </tr>
            )}
            {made.map((m) => (
              <tr key={m.id} className="border-b border-line last:border-0">
                <td className="p-3 tabular-nums">{m.id}</td>
                <td className="p-3 font-bold">{m.reg} <span className="font-normal text-muted">({m.side})</span></td>
                <td className="p-3">{m.kind === "show" ? "Show plate" : "Road legal"}</td>
                <td className="p-3">{m.size}</td>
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
