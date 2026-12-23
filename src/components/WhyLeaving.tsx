"use client";

import { useState } from "react";

// Basket: one tap to say what's stopping them today. Only a count per day is
// kept (Admin → Insights); nothing about the visitor.
const REASONS: [string, string][] = [
  ["price", "💷 The price"],
  ["delivery", "🚚 Delivery cost or time"],
  ["docs", "📄 The documents"],
  ["looking", "👀 Just looking"],
];

export function WhyLeaving() {
  const [done, setDone] = useState(false);
  if (done) return <p className="mt-4 rounded-xl bg-surface p-3 text-center text-sm">Thanks, that helps us get better. 🙏</p>;
  return (
    <div className="mt-4 rounded-xl border border-line bg-white p-3">
      <p className="text-center text-sm font-semibold">Not ordering today? What&apos;s stopping you?</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {REASONS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className="min-h-11 rounded-lg border border-line bg-surface px-2 text-xs font-semibold hover:border-[#b8901f]"
            onClick={() => {
              setDone(true);
              fetch("/api/why", { method: "POST", body: id, keepalive: true }).catch(() => {});
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
