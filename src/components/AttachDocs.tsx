"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// Admin → Documents: type an order number to put loose uploads on that order.
export function AttachDocs({ ids, typed }: { ids: number[]; typed: string }) {
  const router = useRouter();
  const [ref, setRef] = useState(typed);
  const [msg, setMsg] = useState("");
  return (
    <form
      className="mt-2 flex flex-wrap items-center gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setMsg("Saving…");
        const res = await fetch("/api/admin/documents/attach", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids, ref }) }).catch(() => null);
        const data = (await res?.json().catch(() => ({}))) as { error?: string };
        if (res?.ok) router.refresh();
        setMsg(res?.ok ? "✓ Attached" : (data?.error ?? "Couldn't attach. Try again."));
      }}
    >
      <label className="text-sm font-semibold">
        Order number <input className="field ml-1 h-10 w-36 uppercase" value={ref} onChange={(e) => setRef(e.target.value)} required />
      </label>
      <button className="btn btn-gold min-h-10 px-4 text-sm">Attach to this order</button>
      <span role="status" className="text-sm font-semibold">{msg}</span>
    </form>
  );
}
