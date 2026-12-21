"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const sources = [
  ["whatsapp", "WhatsApp"],
  ["google", "Google"],
  ["tiktok", "TikTok"],
  ["instagram", "Instagram"],
  ["facebook", "Facebook"],
  ["email", "Email"],
  ["in_person", "In person"],
] as const;

// Admin → Reviews: paste lots of reviews at once, and ask lots of customers
// for a review at once.
export function BulkReviewTools() {
  const router = useRouter();
  const [tab, setTab] = useState<"reviews" | "emails">("reviews");
  const [text, setText] = useState("");
  const [source, setSource] = useState("whatsapp");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; skipped?: string[] } | null>(null);

  async function submit() {
    setBusy(true);
    setResult(null);
    const res = await fetch("/api/admin/reviews/bulk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: tab, text, source }),
    }).catch(() => null);
    const body = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    setResult(res?.ok ? { ok: true, message: body.message, skipped: body.skipped } : { ok: false, message: body.error ?? "Something went wrong" });
    if (res?.ok) {
      setText("");
      router.refresh();
    }
  }

  const tabCls = (on: boolean) => `rounded-lg px-4 py-2 text-sm font-semibold ${on ? "gold-bg shadow-sm" : "bg-white hover:bg-surface-2"}`;
  return (
    <div className="mb-6 rounded-2xl border border-line bg-white p-5">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={tabCls(tab === "reviews")} onClick={() => (setTab("reviews"), setResult(null))}>
          ➕ Add reviews
        </button>
        <button type="button" className={tabCls(tab === "emails")} onClick={() => (setTab("emails"), setResult(null))}>
          ✉️ Ask customers for reviews
        </button>
      </div>
      {tab === "reviews" ? (
        <>
          <p className="mt-3 text-sm text-muted">
            Paste reviews customers sent you (WhatsApp, Google, TikTok...), exactly as they wrote them. One per line:{" "}
            <code className="rounded bg-surface px-1">Name | 5 | what they said</code>. You can add their email at the end to mark them
            &quot;Verified buyer&quot; if they ordered. Copying rows from a spreadsheet works too. They go straight onto the website.
          </p>
          <label className="mt-3 flex items-center gap-2 text-sm font-semibold">
            Where they came from
            <select value={source} onChange={(e) => setSource(e.target.value)} className="field w-auto py-2">
              {sources.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </>
      ) : (
        <p className="mt-3 text-sm text-muted">
          Paste customers&apos; emails (one per line, or <code className="rounded bg-surface px-1">Name, email</code>). Each gets one short email
          asking for a review. Anyone asked in the last 30 days is skipped automatically. Up to 50 at a time.
        </p>
      )}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
        className="field mt-3 font-mono text-sm"
        placeholder={tab === "reviews" ? "Sarah K | 5 | Plates look amazing, delivered next day!\nJames | 5 | Great service, will use again | james@example.com" : "Sarah Khan, sarah@example.com\njames@example.com"}
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" disabled={busy || !text.trim()} onClick={submit} className="btn btn-dark disabled:opacity-50">
          {busy ? "Working…" : tab === "reviews" ? "Add these reviews" : "Send review requests"}
        </button>
        {result && <p className={`text-sm font-semibold ${result.ok ? "text-[#1f7a3d]" : "text-[#b42318]"}`}>{result.message}</p>}
      </div>
      {result?.skipped && result.skipped.length > 0 && (
        <div className="mt-2 text-sm text-[#8a4a12]">
          <p className="font-semibold">Not added (check the format):</p>
          <ul className="list-disc pl-5">
            {result.skipped.slice(0, 10).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
