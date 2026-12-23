"use client";

import { useState } from "react";

// Admin → order page: a private note and quick tags. Customers never see these.
export function OrderNote({ orderRef, note: first, tags: firstTags, allTags }: { orderRef: string; note: string; tags: string[]; allTags: readonly string[] }) {
  const [note, setNote] = useState(first);
  const [tags, setTags] = useState(firstTags);
  const [state, setState] = useState<"" | "saving" | "saved" | "error">("");
  const save = async (nextTags = tags) => {
    setState("saving");
    const res = await fetch("/api/admin/order-note", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ref: orderRef, note, tags: nextTags }),
    }).catch(() => null);
    setState(res?.ok ? "saved" : "error");
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {allTags.map((t) => {
          const on = tags.includes(t);
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${on ? "border-[#b8901f] bg-gold-soft" : "border-line bg-white"}`}
              onClick={() => {
                const next = on ? tags.filter((x) => x !== t) : [...tags, t];
                setTags(next);
                save(next);
              }}
            >
              {on ? "✓ " : ""}
              {t}
            </button>
          );
        })}
      </div>
      <textarea
        className="field mt-3 min-h-24 w-full"
        placeholder="Note for the workshop (only you see this)"
        value={note}
        maxLength={2000}
        onChange={(e) => {
          setNote(e.target.value);
          setState("");
        }}
      />
      <div className="mt-2 flex items-center gap-3">
        <button type="button" className="btn btn-white min-h-10 px-4 text-sm" onClick={() => save()} disabled={state === "saving"}>
          Save note
        </button>
        <span role="status" className="text-sm text-muted">
          {state === "saved" ? "✓ Saved" : state === "error" ? "Couldn't save. Try again." : ""}
        </span>
      </div>
    </div>
  );
}
