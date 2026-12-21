"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PlatePreview } from "./PlatePreview";
import { type NavItem, nav, plateMenu } from "@/lib/site";
import { type BadgeId, defaultConfig } from "@/lib/plates";

const heading = "text-xs font-bold uppercase tracking-wider text-muted";
const link = "block rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-surface";

// The big "Number Plates" menu (lib/site plateMenu).
function PlateMega({ onPick }: { onPick: () => void }) {
  return (
    <div className="grid gap-6 p-6 lg:grid-cols-[1fr_1fr_1.5fr_1fr]">
      <div>
        <p className={heading}>Make your plates</p>
        <ul className="mt-2">
          {plateMenu.make.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={onPick} className="block rounded-lg px-2 py-2 hover:bg-surface">
                <span className="block text-sm font-bold">{l.label}</span>
                <span className="block text-xs text-muted">{l.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={`${heading} mt-4`}>Plate sizes</p>
        <ul className="mt-2">
          {plateMenu.sizes.map((l) => (
            <li key={l.label}>
              <Link href={l.href} onClick={onPick} className={link}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className={heading}>Plate styles</p>
        <ul className="mt-2">
          {plateMenu.styles.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={onPick} className={link}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className={heading}>Badges &amp; flags</p>
        <ul className="mt-2 grid grid-cols-2 gap-2">
          {plateMenu.badges.map((b) => {
            const border = b.badge === "border";
            const config = { ...defaultConfig, reg: "AB12 CDE", badge: (border ? "none" : b.badge) as BadgeId, border: border ? ("black" as const) : ("none" as const) };
            return (
              <li key={b.badge}>
                <Link
                  href={border ? "/design?border=black" : `/design?badge=${b.badge}`}
                  onClick={onPick}
                  className="block rounded-xl border border-line p-2 text-center transition-colors hover:border-[#b8901f]"
                >
                  <PlatePreview config={config} side="front" className="w-full" />
                  <span className="mt-1.5 block text-xs font-semibold">{b.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="rounded-2xl bg-surface p-4">
        <p className={heading}>Accessories</p>
        <ul className="mt-2">
          {plateMenu.accessories.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={onPick} className={link}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/design" onClick={onPick} className="btn btn-dark mt-4 w-full text-sm">
          Build my plates
        </Link>
      </div>
    </div>
  );
}

const active = (pathname: string, item: NavItem) =>
  (item.href && item.href !== "/design" && pathname.startsWith(item.href)) ||
  (item.mega && /^\/(design|plates|2d-|3d-|4d-)/.test(pathname)) ||
  item.items?.some((l) => pathname.startsWith(l.href));

const chevron = (
  <svg viewBox="0 0 20 20" className="h-4 w-4 opacity-60" fill="currentColor" aria-hidden>
    <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
  </svg>
);

// Desktop menu: hover (or click / keyboard) to open a dropdown.
export function DesktopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const close = () => setOpen(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close the menu after moving to another page
    setOpen(null);
  }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav className="relative mb-3 hidden lg:block" aria-label="Main" onMouseLeave={() => (timer.current = setTimeout(close, 150))} onMouseEnter={() => clearTimeout(timer.current)}>
      <ul className="flex items-center gap-1 rounded-xl bg-surface-2/70 p-1.5">
        {nav.map((item) => {
          const dropdown = Boolean(item.mega || item.items);
          const on = active(pathname, item);
          const cls = `flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
            on ? "gold-bg shadow-sm" : open === item.label ? "bg-white" : "hover:bg-white"
          }`;
          return (
            <li key={item.label} className={item.items ? "relative" : ""} onMouseEnter={() => setOpen(dropdown ? item.label : null)}>
              {dropdown ? (
                <button type="button" className={cls} aria-expanded={open === item.label} onClick={() => setOpen((o) => (o === item.label ? null : item.label))}>
                  {item.label}
                  {chevron}
                </button>
              ) : (
                <Link href={item.href!} className={cls}>
                  {item.label}
                </Link>
              )}
              {open === item.label && item.items && (
                <div className="absolute left-0 top-full z-50 pt-2">
                  <ul className="w-56 rounded-2xl border border-line bg-white p-2 shadow-xl shadow-black/10">
                    {item.items.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={close} className={link}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {open && nav.find((n) => n.label === open)?.mega && (
        <div className="absolute inset-x-0 top-full z-50 pt-2">
          <div className="rounded-2xl border border-line bg-white shadow-xl shadow-black/10">
            <PlateMega onPick={close} />
          </div>
        </div>
      )}
    </nav>
  );
}

// Phone menu: each dropdown opens in place.
export function MobileNav({ onPick }: { onPick: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>("Number Plates");
  return (
    <ul>
      {nav.map((item) => {
        if (!item.mega && !item.items)
          return (
            <li key={item.label}>
              <Link href={item.href!} onClick={onPick} className={`block border-b border-line py-4 text-lg font-semibold ${active(pathname, item) ? "text-gold" : ""}`}>
                {item.label}
              </Link>
            </li>
          );
        const isOpen = open === item.label;
        return (
          <li key={item.label} className="border-b border-line">
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : item.label)} className="flex w-full items-center justify-between py-4 text-lg font-semibold">
              {item.label}
              <span className={`transition-transform ${isOpen ? "rotate-180" : ""}`}>{chevron}</span>
            </button>
            {isOpen && item.items && (
              <ul className="pb-3">
                {item.items.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={onPick} className="block py-2 pl-3 font-semibold text-ink/80">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {isOpen && item.mega && (
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 pb-4 pl-3">
                {[
                  ["Make", plateMenu.make],
                  ["Styles", plateMenu.styles],
                  ["Sizes", plateMenu.sizes],
                  ["Accessories", plateMenu.accessories],
                ].map(([title, links]) => (
                  <div key={title as string} className="mt-2">
                    <p className={heading}>{title as string}</p>
                    {(links as readonly { href: string; label: string }[]).map((l) => (
                      <Link key={l.label} href={l.href} onClick={onPick} className="block py-1.5 text-sm font-semibold text-ink/80">
                        {l.label}
                      </Link>
                    ))}
                  </div>
                ))}
                <div className="col-span-2 mt-2">
                  <p className={heading}>Badges &amp; flags</p>
                  <div className="mt-1 flex flex-wrap gap-x-4">
                    {plateMenu.badges.map((b) => (
                      <Link key={b.badge} href={b.badge === "border" ? "/design?border=black" : `/design?badge=${b.badge}`} onClick={onPick} className="py-1.5 text-sm font-semibold text-ink/80">
                        {b.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
