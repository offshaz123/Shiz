"use client";

import { useState } from "react";
import { Stars } from "./Stars";

export type WallReview = { id: number; name: string; rating: number; body: string; verified: boolean; source: string; plates: boolean; service: boolean };

const sourceLabel: Record<string, string> = {
  whatsapp: "via WhatsApp",
  google: "via Google",
  tiktok: "via TikTok",
  instagram: "via Instagram",
  facebook: "via Facebook",
  email: "via email",
  in_person: "in person",
};

// /reviews: every approved review, with tabs for what people said about the
// plates and about our service (picked from their own words).
export function ReviewWall({ reviews }: { reviews: WallReview[] }) {
  const [tab, setTab] = useState<"all" | "plates" | "service">("all");
  const tabs = [
    ["all", "All reviews", reviews.length],
    ["plates", "About the plates", reviews.filter((r) => r.plates).length],
    ["service", "About our service", reviews.filter((r) => r.service).length],
  ] as const;
  const shown = tab === "all" ? reviews : reviews.filter((r) => r[tab]);
  return (
    <>
      <div className="flex flex-wrap justify-center gap-2" role="tablist">
        {tabs.map(([id, label, n]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${tab === id ? "gold-bg shadow-sm" : "border border-line bg-white hover:bg-surface"}`}
          >
            {label} <span className="opacity-60">({n})</span>
          </button>
        ))}
      </div>
      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {shown.map((r) => (
          <figure key={r.id} className="mb-4 break-inside-avoid rounded-2xl border border-line bg-white p-5 shadow-sm">
            <Stars rating={r.rating} />
            <blockquote className="mt-3 whitespace-pre-line text-sm leading-relaxed">{r.body}</blockquote>
            <figcaption className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold">{r.name}</span>
              {r.verified && <span className="rounded-full bg-[#e7f6ec] px-2 py-0.5 text-xs font-bold text-[#1f7a3d]">✓ Verified buyer</span>}
              {sourceLabel[r.source] && <span className="text-xs text-muted">{sourceLabel[r.source]}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
