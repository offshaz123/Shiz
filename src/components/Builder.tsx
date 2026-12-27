"use client";

import { currentSeason } from "@/lib/seasonal";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PlatePreview } from "./PlatePreview";
import { CarPreview, fitsCar } from "./CarPreview";
import { LaunchPrice } from "./LaunchPrice";
import { DispatchCountdown } from "./DispatchCountdown";
import { SaveDesign } from "./SaveDesign";
import { isLiveSaleOn, liveSale } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { showFonts } from "@/lib/show-fonts";
import { trackAddToCart, trackBuilderStep, trackViewBuilder } from "@/lib/track";
import { KlarnaNote } from "./Klarna";
import {
  type PlateConfig,
  type PlateType,
  offeredBadges,
  borders,
  defaultConfig,
  extrasPrice,
  fixings,
  SHOW_MAX,
  maxShowChars,
  RAISED_SHOW_MAX,
  showTextLength,
  cleanShowText,
  formatReg,
  isValidPlateText,
  plateText,
  money,
  charCount,
  fitsSize,
  materials,
  sizeOf,
  sizePrice,
  sizes,
  styles,
  unitPrice,
  whichPlates,
  isValidReg,
  sanitiseItem,
} from "@/lib/plates";

const tabs = ["Size", "Style", "Additions"] as const;

const trust = [
  { title: "DVLA Compliant", text: "BS AU 145e certified", icon: "M12 2 4 5v6c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V5l-8-3Z" },
  { title: "FREE Delivery from £39.99", text: "Order before 2pm for same day dispatch", icon: "M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z", highlight: true },
  { title: "Made in UK", text: "Made to order in-house", icon: "M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" },
  { title: "Premium Materials", text: "High-impact acrylic, reflective", icon: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.5 5.5L12 15l3.5 5.5L12 19l-3.5 1.5Z" },
];

const plateTypes: { id: PlateType; name: string; note: string; icon: string }[] = [
  { id: "legal", name: "For my car", note: "Road legal, BS AU 145e", icon: "M12 2 4 5v6c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V5l-8-3Zm-1 13-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4L11 15Z" },
  { id: "show", name: "For display", note: "Show plate: any words, not road legal", icon: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.5 5.5L12 15l3.5 5.5L12 19l-3.5 1.5Z" },
];

// A small outline of a plate size, drawn to scale (standard = 62px wide).
// Two-line plates show two bars for the two rows of characters.
function SizeShape({ size }: { size: (typeof sizes)[number] }) {
  const w = size.width / 10;
  const h = size.height / 10;
  const t = 2.8;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w * 1.2} height={h * 1.2} aria-hidden>
      {size.hex ? (
        <polygon points={`${t},0.4 ${w - t},0.4 ${w - 0.4},${h / 2} ${w - t},${h - 0.4} ${t},${h - 0.4} 0.4,${h / 2}`} fill="#f6c500" stroke="#8a6812" strokeWidth="0.6" strokeLinejoin="round" />
      ) : (
        <rect x="0.3" y="0.3" width={w - 0.6} height={h - 0.6} rx="1" fill="#f6c500" stroke="#8a6812" strokeWidth="0.6" />
      )}
      {size.lines === 2 && (
        <>
          <rect x={w * 0.18} y={h * 0.2} width={w * 0.64} height={h * 0.22} rx="0.5" fill="#14110b" opacity="0.75" />
          <rect x={w * 0.25} y={h * 0.56} width={w * 0.5} height={h * 0.22} rx="0.5" fill="#14110b" opacity="0.75" />
        </>
      )}
    </svg>
  );
}

// Keeps at most `max` letters and numbers (spaces don't count).
// A surprise free gift goes in every parcel. What it is depends on what the
// shop has in (pads, screws, a keyring...), so the site never names it.
function FreeGift() {
  return (
    <p className="mt-3 flex items-center gap-2 rounded-xl border border-[#e8d89a] bg-[#fdf8e7] px-3 py-2 text-sm">
      <span aria-hidden className="text-lg">🎁</span>
      <span>
        {isLiveSaleOn() ? (
          <>
            <strong>{liveSale?.name}:</strong> buy a <strong>3D or 4D pair</strong> and claim a <strong>FREE show plate</strong> with any name in your basket, plus {currentSeason().percent}% off with{" "}
            <strong>{liveSale?.code}</strong> and a free surprise gift.
          </>
        ) : (
          <>
            <strong>FREE surprise gift</strong> in every order. A little extra from us, packed with your plates.
          </>
        )}
      </span>
    </p>
  );
}

// Under a plate, so people know they can tap it to see it bigger.
function ZoomHint() {
  return (
    <span className="pointer-events-none mt-2 flex items-center justify-center gap-1 text-xs font-semibold text-muted">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
      </svg>
      Tap the plate to see it bigger
    </span>
  );
}

function limitChars(text: string, max: number) {
  let n = 0;
  return [...text].filter((ch) => /\s/.test(ch) || ++n <= max).join("");
}

function Heading({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-3 mt-7 flex items-baseline justify-between gap-3 first:mt-0">
      <h3 className="font-display text-xl font-bold">{children}</h3>
      {aside && <span className="text-xs text-muted">{aside}</span>}
    </div>
  );
}

// A row with a round radio button, label and price, like a classic order form.
function Radio({
  name,
  checked,
  onChange,
  label,
  price,
  boxed = false,
  disabled = false,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  price?: number;
  boxed?: boolean;
  disabled?: boolean;
}) {
  return (
    <label
      className={`flex items-center gap-3 ${disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"} ${
        boxed
          ? `rounded-lg border px-3 py-2.5 text-sm ${checked ? "border-[#b8901f] bg-gold-soft" : "border-line bg-white hover:border-[#c9c6b8]"}`
          : "py-1.5"
      }`}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} disabled={disabled} className="h-5 w-5 shrink-0 accent-[#8a6812]" />
      <span className="flex-1">{label}</span>
      {price ? <span className={boxed ? "font-semibold text-gold" : ""}>+{money(price)}</span> : null}
    </label>
  );
}

// The design being made is kept on this device, so it's still there if they
// leave and come back (only used when the builder is opened with no link).
const DRAFT_KEY = "pu-draft";

// Show plates: our picks shown first in the font list, and one-tap ideas.
const TOP_FONTS: string[] = ["plate", "arial-black", "times", "celtic"];
const SHOW_IDEAS: [string, string][] = [
  ["👧 Kid's name", "SOPHIE"],
  ["🏠 House name", "NO 7"],
  ["🍺 Man cave", "MAN CAVE"],
  ["💼 Business", "OPEN"],
  ["💍 Wedding", "MR & MRS"],
  ["🎂 Birthday", "JAMES 21"],
];

// Help me choose: a plain answer for each kind of buyer.
const STYLE_HELP: [string, string, string][] = [
  ["Lowest price", "standard", "Flat printed letters. Clean and simple."],
  ["Raised and glossy", "3d-gel", "Domed gel letters that catch the light."],
  ["Sharp raised letters", "4d-3mm", "Laser-cut acrylic letters, 3mm deep."],
  ["Boldest look", "7mm-gel", "Our deepest letters with a gel top."],
];
// A real close-up from the workshop for the styles we have a photo of.
const STYLE_PHOTO: Record<string, string> = { "3d-gel": "/workshop/side-3d-gel.jpg", "4d-3mm": "/workshop/side-4d.jpg", "4d-5mm": "/workshop/side-4d.jpg" };

export function Builder({
  initial,
  showPlateNotice = false,
  restore = false,
}: {
  initial: Partial<PlateConfig>;
  showPlateNotice?: boolean;
  restore?: boolean;
}) {
  const router = useRouter();
  useEffect(() => trackViewBuilder(), []);
  const { add } = useCart();
  const [c, setC] = useState<PlateConfig>({ ...defaultConfig, ...initial });
  const [draftRead, setDraftRead] = useState(false);
  useEffect(() => {
    if (restore) {
      try {
        const d = sanitiseItem({ ...JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null"), id: "draft", qty: 1 });
        // Only a road-legal design is brought back: "Build Now" always opens on
        // road legal, never on a show plate left over from an earlier visit.
        if (d && d.reg.trim() && d.type !== "show") {
          const { id: _id, qty: _qty, ...saved } = d;
          void _id;
          void _qty;
          // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the saved design after hydration
          setC({ ...defaultConfig, ...saved });
        }
      } catch {}
    }
    setDraftRead(true);
  }, [restore]);
  useEffect(() => {
    if (!draftRead) return;
    try {
      if (c.reg.trim()) localStorage.setItem(DRAFT_KEY, JSON.stringify(c));
    } catch {}
  }, [c, draftRead]);
  const [tab, setTabState] = useState(0);
  // Counts reaching Style and Extras (Admin → Insights), once per visit.
  useEffect(() => {
    if (tab === 1) trackBuilderStep("style", c.type);
    if (tab === 2) trackBuilderStep("extras", c.type);
  }, [tab, c.type]);
  // Customers go through every step (size, style, extras) before the plate
  // goes in the basket: until they have, the button takes them to the next
  // step. A style picked before arriving (from a link or a style page) is
  // only a starting point, so the Style step is still shown.
  const [seen, setSeen] = useState<number[]>([0]);
  const [stepError, setStepError] = useState("");
  // Show plates: one tick, "I understand this is not road legal", before the basket.
  const [understood, setUnderstood] = useState(false);
  const [help, setHelp] = useState(false);
  // Show plates in any font except the standard plate font are printed only.
  const fontOnlyPrinted = c.type === "show" && !!c.font && c.font !== "plate";
  // A design that arrives (from a link or a saved draft) with a raised style
  // it can't be made in goes back to the printed plate.
  const raisedNotMade = c.type === "show" && c.style !== "standard" && (fontOnlyPrinted || showTextLength(c.reg) > RAISED_SHOW_MAX);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- correcting a design that can't be made
    if (raisedNotMade) setC((v) => ({ ...v, style: "standard" }));
  }, [raisedNotMade]);
  const setTab = (i: number) => {
    setTabState(i);
    setSeen((v) => (v.includes(i) ? v : [...v, i]));
    setStepError("");
  };
  const nextStep = [1, 2].find((i) => !seen.includes(i)) ?? null;
  // One button, worded the same everywhere: it goes to the next step the
  // customer hasn't seen, then adds the plate to the basket.
  const buttonLabel = nextStep === 1 ? "Next: Choose Style" : nextStep === 2 ? "Next: Extras" : "Add to Basket";
  // In the full-screen view, car plates are shown on the car: each tap zooms in, then back out.
  const CAR_ZOOMS = [1, 2, 3.4];
  const [carZoom, setCarZoom] = useState(0);
  const openZoom = () => {
    setCarZoom(0);
    setZoom(true);
  };
  // Tapping a plate shows it full screen (people tap the plate to see it closer).
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    if (!zoom) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [zoom]);
  // Most people want a standard plate, so the other sizes are tucked away
  // until asked for (or already chosen, e.g. from a motorbike page).
  const [moreSizes, setMoreSizes] = useState((initial.size ?? "standard") !== "standard");
  // Text from a link that isn't a registration: the plate stays road legal and they're asked for their reg.
  const [regError, setRegError] = useState(
    showPlateNotice && initial.reg ? `"${initial.reg}" isn't a UK registration. Type your car's registration, e.g. AB12 CDE` : "",
  );
  const [notice, setNotice] = useState(false);
  // Set up as a show plate only because the text from the link wasn't a
  // registration (not chosen by the customer): typing a real one switches back.
  const [autoShow, setAutoShow] = useState(false);
  // A real registration typed on a show plate (e.g. after a "show plates"
  // advert): ask plainly whether it's for their car, as many want road legal.
  const [keepShow, setKeepShow] = useState(false);

  // Fonts are for show plates only: going back to road legal puts the plate font back.
  const set = (patch: Partial<PlateConfig>) =>
    setC((prev) => {
      const next = { ...prev, ...patch };
      if (next.type !== "show") delete next.font;
      // A show plate starts as one plate (they can add a second); a road-legal one as a pair.
      if (patch.type && patch.type !== prev.type && !patch.which) next.which = patch.type === "show" ? "rear" : "pair";
      return next;
    });
  const style = styles.find((s) => s.id === c.style)!;
  const fixing = fixings.find((f) => f.id === c.fixing)!;
  const badge = offeredBadges.find((b) => b.id === c.badge) ?? offeredBadges[0];
  const size = sizeOf(c);
  const material = materials.find((m) => m.id === c.material) ?? materials[0];
  const fits = fitsSize(c);
  const chars = charCount(plateText(c));
  const sizeError = fits ? "" : `${plateText(c)} has ${chars} characters, too many for a ${size.short} plate. Choose a bigger size.`;
  const showFront = c.which !== "rear";
  const showRear = c.which !== "front";
  // A hex shape is listed as an add-on; the bike / 4x4 saving is taken off the plates.
  const platesPrice = sizePrice(style, size, c.which) - Math.max(0, size.extra);

  // "Tick if not required" for one side switches to the other side only.
  // Unticking brings it back. Both can't be unticked at once.
  const toggleNotRequired = (side: "front" | "rear", notRequired: boolean) => {
    if (!notRequired) set({ which: "pair" });
    else set({ which: side === "front" ? "rear" : "front" });
  };

  const addToBasket = () => {
    if (!isValidPlateText(c)) {
      setRegError(
        c.type === "show"
          ? "Please type the text you want on your show plate"
          : "Please enter a valid UK registration, e.g. AB12 CDE",
      );
      document.getElementById("reg")?.scrollIntoView({ behavior: "smooth", block: "center" });
      document.getElementById("reg")?.focus({ preventScroll: true });
      return;
    }
    if (!fits) {
      setTab(0);
      setStepError(sizeError.replace(/\.$/, ""));
      document.getElementById("plate-steps")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (nextStep !== null) {
      setTab(nextStep);
      document.getElementById("plate-steps")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (c.type === "show" && !understood) {
      setTab(2);
      setStepError("Please tick the box to say you understand a show plate is not road legal");
      document.getElementById("plate-steps")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {}
    const item = { ...c, reg: plateText(c) };
    add(item);
    trackAddToCart({ ...item, id: "", qty: 1 });
    router.push("/basket?added=1");
  };

  const sizeLabel = `${size.short} (${size.width}mm x ${size.height}mm)`;
  const summary: [string, string][] = [
    [c.type === "show" ? "Plate Text" : "Registration", plateText(c) || "-"],
    ["Plate Type", c.type === "show" ? "Show Plate" : "Road Legal"],
    ...(c.type === "show" ? [["Font", showFonts.find((f) => f.id === (c.font ?? "plate"))!.name] as [string, string]] : []),
    ["Size", sizeLabel],
    ["Style", style.name],
    ["Material", material.name],
    ["Quantity", c.which === "pair" ? "Front and Rear" : whichPlates.find((w) => w.id === c.which)!.name],
  ];
  const addOns: [string, number][] = [
    ...(size.extra > 0 ? [[size.hex ? "Hex shape" : `${size.short} size`, size.extra] as [string, number]] : []),
    ...(material.price ? [[material.name, material.price] as [string, number]] : []),
    ...(c.border !== "none" && size.border ? [["Black Border", extrasPrice.border] as [string, number]] : []),
    ...(c.badge !== "none" && size.badge ? [[badge.name, extrasPrice.badge] as [string, number]] : []),
    ...(c.fixing !== "none" ? [[fixing.name, fixing.price] as [string, number]] : []),
  ];

  return (
    <div className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-4 sm:px-6 sm:pt-6 lg:pb-10">
        <h1 className="text-center font-display text-2xl font-bold sm:text-4xl">Build Your Number Plates</h1>

        {/* The offer, big and at the top, so nobody misses it. */}
        {/* It looks like a button, so while the sale is on it is one: it opens the styles. */}
        <p className="gold-bg mx-auto mt-3 max-w-2xl rounded-xl text-center font-display text-lg font-bold leading-snug shadow-sm sm:text-2xl">
          {isLiveSaleOn() ? (
            <button type="button" className="block w-full rounded-xl px-4 py-3" onClick={() => setTab(1)}>
              🎁 Buy a 3D/4D pair, get a show plate <span className="underline decoration-2 underline-offset-4">FREE</span>
              <span className="mt-0.5 block font-sans text-sm font-semibold">Plus a surprise gift and {currentSeason().percent}% off with {liveSale?.code}</span>
              <span className="mt-0.5 block font-sans text-xs font-semibold underline">Tap to pick 3D gel or 4D ›</span>
            </button>
          ) : (
            <span className="block px-4 py-3">🎁 FREE surprise gift in every order</span>
          )}
        </p>

        <ul className="mt-5 hidden grid-cols-2 gap-3 sm:grid lg:grid-cols-4">
          {trust.map((t) => (
            <li
              key={t.title}
              className={`flex items-center gap-3 rounded-xl border p-3 ${
                t.highlight ? "border-[#d9c37a] bg-[#fdf8e7]" : "border-line bg-white"
              }`}
            >
              <span className="gold-bg flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
                  <path d={t.icon} />
                </svg>
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-bold">{t.title}</span>
                <span className="hidden text-muted sm:block">{t.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid gap-6 sm:mt-6 lg:grid-cols-2 lg:items-start">
          {/* Configure */}
          <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
            <h2 className="sr-only">Configure Your Plate</h2>
            <div className="p-4 sm:p-6">
              <div className="mb-5">
                    <Heading>Is this for your car on the road, or for display?</Heading>
                    <div className="grid grid-cols-2 gap-3">
                      {plateTypes.map((t) => (
                        <label
                          key={t.id}
                          className={`relative flex cursor-pointer flex-col rounded-xl border-2 p-4 transition-colors ${
                            c.type === t.id ? "border-[#b8901f] bg-gold-soft" : "border-line bg-white hover:border-[#c9c6b8]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="plate-type"
                            checked={c.type === t.id}
                            onChange={() => {
                              // Back to road legal: snap a real registration to the legal
                              // spacing. Show plate words (e.g. "MR & MRS") are cleared, so
                              // the box is empty and ready for the car's registration.
                              const real = isValidReg(c.reg);
                              set(t.id === "legal" ? { type: t.id, reg: real ? formatReg(c.reg) : "" } : { type: t.id });
                              setAutoShow(false);
                              setRegError("");
                            }}
                            className="absolute right-3 top-3 h-5 w-5 accent-[#8a6812]"
                          />
                          <span className="flex items-center gap-2 pr-6 font-display text-lg font-bold leading-tight sm:text-xl">
                            <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                              <path d={t.icon} />
                            </svg>
                            {t.name}
                          </span>
                          <span className="mt-1 text-sm text-muted">{t.note}</span>
                          {c.type === t.id && <span className="mt-1 block text-xs font-bold text-[#1f7a3d]">✓ Chosen</span>}
                        </label>
                      ))}
                    </div>

                    {c.type === "legal" ? (
                      <p className="mt-4 rounded-xl border border-[#cfe6d4] bg-[#f1faf3] p-3 text-sm text-[#1f5f33]">
                        ✅ BS AU 145e certified and DVLA compliant. We&apos;ll need your V5C and ID after you order.{" "}
                        <Link href="/legal#documents" className="font-semibold underline">
                          Learn more
                        </Link>
                      </p>
                    ) : (
                      <div role="alert" className="mt-4 flex gap-3 rounded-xl border-2 border-[#b42318] bg-[#fdecec] p-4 text-sm text-[#7a1a12]">
                        <span aria-hidden className="shrink-0 animate-pulse text-3xl leading-none motion-reduce:animate-none">🚨</span>
                        <div>
                          <p className="font-display text-lg font-bold uppercase">Show plate: not road legal</p>
                          <p className="mt-1">
                            This is for display only: your bedroom, garage, house, man cave or a gift. That&apos;s why you can pick any
                            font and any words. <strong>Do NOT put it on a car you drive on the road.</strong>
                          </p>
                          <p className="mt-2">Need one for the road?</p>
                          <button
                            type="button"
                            className="btn btn-white mt-1 min-h-11 px-4 text-sm"
                            onClick={() => {
                              const real = isValidReg(c.reg);
                              set({ type: "legal", reg: real ? formatReg(c.reg) : "" });
                              setRegError("");
                            }}
                          >
                            Switch to Road Legal
                          </button>
                        </div>
                      </div>
                    )}

              </div>
              <div className="rounded-xl border border-[#e8d89a] bg-[#fdf8e7] p-4">
                <label htmlFor="reg" className="mb-2 block text-sm font-semibold">
                  {c.type === "show" ? "Show Plate Text" : "Registration Number"}
                </label>
                <input
                  id="reg"
                  className="field h-14 text-center text-xl font-bold uppercase tracking-[0.15em] placeholder:font-semibold placeholder:tracking-wider placeholder:text-black/35"
                  value={c.reg}
                  onChange={(e) => {
                    const v = e.target.value.toUpperCase();
                    // A hex plate only fits so many characters: stop typing there.
                    const text = limitChars(c.type === "show" ? cleanShowText(v) : v, Math.min(size.hex ? size.chars : Infinity, c.type === "show" ? maxShowChars(c.font, c.style) : Infinity));
                    if (autoShow && isValidReg(text)) {
                      set({ type: "legal", reg: formatReg(text) });
                      setAutoShow(false);
                      setNotice(false);
                      setRegError("");
                      return;
                    }
                    // Road legal: put the DVLA space in as soon as it's a real registration.
                    // Show plates keep the spacing exactly as typed.
                    set({ reg: c.type === "legal" && isValidReg(text) ? formatReg(text) : text });
                    setRegError("");
                  }}
                  // Road-legal plates get the legal spacing; show plates keep it exactly as typed.
                  onBlur={() => c.type === "legal" && isValidReg(c.reg) && set({ reg: formatReg(c.reg) })}
                  placeholder={c.type === "show" ? "Type anything" : "Enter registration"}
                  maxLength={c.type === "show" ? SHOW_MAX : size.hex ? size.chars + 1 : 9}
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  aria-invalid={!!regError}
                  aria-describedby={regError ? "reg-err" : "reg-hint"}
                />
                {regError ? (
                  <div id="reg-err" className="mt-2 text-center text-sm font-medium text-red-700">
                    {regError}
                    {c.type === "legal" && c.reg.trim() && !isValidReg(c.reg) && (
                      <button
                        type="button"
                        className="mt-1 block w-full py-1 font-semibold text-ink underline"
                        onClick={() => {
                          set({ type: "show", reg: cleanShowText(c.reg).trim() });
                          setRegError("");
                        }}
                      >
                        It&apos;s a name or word, not for a car: make it a show plate
                      </button>
                    )}
                  </div>
                ) : (
                  <p id="reg-hint" className="mt-2 text-center text-xs text-muted">
                    {c.type === "show"
                      ? isValidReg(c.reg)
                        ? "This is a UK registration. To drive with it, choose Road Legal below."
                        : `Show plate: any text, spaces wherever you like (up to ${Math.min(maxShowChars(c.font, c.style), size.hex ? size.chars : 99)} characters in this font)`
                      : isValidReg(c.reg) && !/^[A-Z]{2}\d{2}[A-Z]{3}$/.test(c.reg.replace(/\s/g, ""))
                        ? "✓ Private registration recognised, spaced to DVLA rules"
                        : size.lines === 2
                          ? "Two lines: the first part on top (e.g. AB12) and the rest underneath (CDE)"
                          : `Max ${size.chars} characters for selected plate size`}
                  </p>
                )}
              </div>

              {/* Show plates only: pick a font. Hidden (and reset) for road-legal plates. */}
              {c.type === "show" && (
                <div className="mt-4">
                  <p className="mb-1 text-sm font-semibold">Need an idea? Tap one, then change the words.</p>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {SHOW_IDEAS.map(([label, text]) => (
                      <button
                        key={label}
                        type="button"
                        className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold hover:border-[#b8901f]"
                        onClick={() => {
                          set({ reg: limitChars(text, maxShowChars(c.font, c.style)) });
                          setRegError("");
                          document.getElementById("reg")?.focus({ preventScroll: true });
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="mb-1 text-sm font-semibold">
                    Font <span className="font-normal text-muted">(show plates only)</span>
                  </p>
                  <div role="radiogroup" aria-label="Show plate font" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
                    {[...showFonts].sort((a, b) => Number(TOP_FONTS.includes(b.id)) - Number(TOP_FONTS.includes(a.id))).map((f) => {
                      const on = (c.font ?? "plate") === f.id;
                      const sample = (plateText(c) || "ABC").slice(0, 6);
                      return (
                        <button
                          key={f.id}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => {
                            // Wider fonts fit fewer characters: trim the text to what fits.
                            // Raised styles (3D, 4D, gel) are only made in the standard plate font.
                            set({ font: f.id === "plate" ? undefined : f.id, reg: limitChars(c.reg, f.max), ...(f.id === "plate" ? {} : { style: "standard" }) });
                          }}
                          className={`flex min-w-[92px] shrink-0 flex-col items-center rounded-xl border px-3 py-2 transition ${on ? "border-gold bg-[#fdf8e7] ring-2 ring-gold/40" : "border-line bg-white hover:border-gold/60"}`}
                        >
                          <span className="truncate text-lg leading-tight" style={{ fontFamily: f.css, fontWeight: f.weight }}>
                            {sample}
                          </span>
                          <span className="mt-0.5 whitespace-nowrap text-[11px] text-muted">{f.name.replace("Standard plate font", "Standard")}</span>
                          {TOP_FONTS.includes(f.id) && <span className="mt-0.5 rounded-full bg-gold-soft px-1.5 text-[10px] font-bold text-gold">Top pick</span>}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-muted">Preview is a close match; we make it in the exact font you pick. Not road legal.</p>
                </div>
              )}

              {/* On phones the full preview is further down the page, so show the plate
                  straight under the registration, where they see it as they type. */}
              <button
                type="button"
                onClick={openZoom}
                className="relative mt-3 block w-full rounded-xl bg-surface-2/60 p-3 lg:hidden"
                aria-label="See your plates bigger"
              >
                <div key={plateText(c)} className="plate-press"><PlatePreview config={c} side="rear" className="w-full drop-shadow-md" /></div>
                <ZoomHint />
              </button>

              {/* Plate size first: it changes the shape, so customers pick it before anything else. */}
              <div className="mt-5">
                <p className="mb-2 text-sm font-semibold">Plate Size</p>
                <div role="radiogroup" aria-label="Plate size" className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {(moreSizes ? sizes : sizes.filter((s) => s.id === c.size)).map((s) => {
                    const on = c.size === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => {
                          // Some sizes have no room for a flag or border; motorbikes only have a rear plate.
                          set({
                            size: s.id,
                            ...(!s.badge && { badge: "none" as const }),
                            ...(!s.border && { border: "none" as const }),
                            ...(s.rearOnly ? { which: "rear" as const } : size.rearOnly ? { which: "pair" as const } : {}),
                          });
                          setStepError("");
                        }}
                        className={`flex flex-col items-center rounded-xl border-2 px-1 py-2.5 text-center transition-colors ${
                          on ? "border-[#b8901f] bg-gold-soft" : "border-line bg-white hover:border-[#c9c6b8]"
                        }`}
                      >
                        <SizeShape size={s} />
                        <span className="mt-1.5 text-sm font-bold">{s.short}</span>
                        <span className="text-[11px] leading-tight text-muted">
                          {s.hex ? `${s.chars === 4 ? "up to 4" : s.chars} characters` : s.lines === 2 ? (s.rearOnly ? "2 lines · rear only" : "2 lines · square") : "up to 7 characters"}
                        </span>
                        <span className={`text-[11px] font-semibold ${s.extra > 0 ? "text-gold" : s.extra < 0 ? "text-[#1f7a3d]" : "text-muted"}`}>
                          {s.extra > 0 ? `+${money(s.extra)}` : s.extra < 0 ? `${money(-s.extra)} less` : "Included"}
                        </span>
                      </button>
                    );
                  })}
                  {!moreSizes && (
                    <button
                      type="button"
                      onClick={() => setMoreSizes(true)}
                      className="col-span-2 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-line bg-white px-2 py-2.5 text-center hover:border-[#c9c6b8] sm:col-span-3"
                    >
                      <span className="text-sm font-bold">Other sizes ›</span>
                      <span className="text-[11px] leading-tight text-muted">Hex, motorbike, 4x4 / import</span>
                    </button>
                  )}
                </div>
                <p className="mt-2 text-xs text-muted">
                  {c.type === "show" ? size.note.replace(/\s*Fits most cars\.?/, " A good size for a wall, shelf or door.").replace("Standard UK car plate", "Standard plate") : size.note}
                </p>
                {sizeError && (
                  <p role="alert" className="mt-2 rounded-lg border border-[#f1c9a5] bg-[#fff5ec] p-3 text-sm font-semibold text-[#8a4a12]">
                    {sizeError}
                  </p>
                )}
              </div>


              {c.type === "show" && isValidReg(c.reg) && !keepShow && (
                <div role="alert" className="mt-4 rounded-xl border-2 border-gold bg-gold-soft p-3 text-sm text-ink">
                  <p className="font-bold">
                    {formatReg(c.reg)} is a UK registration. Is it for your car?
                  </p>
                  <p className="mt-1">Show plates can&apos;t be used on the road. Road legal plates are made to the DVLA standard for driving.</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button type="button" className="btn btn-gold min-h-11 text-xs sm:text-sm" onClick={() => set({ type: "legal", reg: formatReg(c.reg) })}>
                      Yes, make it road legal
                    </button>
                    <button type="button" className="btn btn-white min-h-11 text-xs sm:text-sm" onClick={() => setKeepShow(true)}>
                      No, keep show plate
                    </button>
                  </div>
                </div>
              )}

              {notice && c.type === "show" && !isValidReg(c.reg) && (
                <div className="mt-4 rounded-xl border border-[#f1c9a5] bg-[#fff5ec] p-3 text-sm text-[#8a4a12]">
                  <p>
                    <strong>&ldquo;{plateText(c)}&rdquo; isn&apos;t a UK registration</strong>, so we&apos;ve set it up as a{" "}
                    <strong>show plate</strong> (display / off-road only).
                  </p>
                  <p className="mt-1">
                    If it&apos;s your car&apos;s real registration, choose <strong>Road Legal</strong> below and check it&apos;s typed
                    correctly.
                  </p>
                  <button type="button" className="mt-1 py-2 font-semibold underline" onClick={() => setNotice(false)}>
                    OK, got it
                  </button>
                </div>
              )}

              <div id="plate-steps" role="tablist" aria-label="Plate options" className="mt-5 grid scroll-mt-36 grid-cols-3 gap-2">
                {tabs.map((t, i) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    id={`tab-${i}`}
                    aria-selected={tab === i}
                    aria-controls={`panel-${i}`}
                    onClick={() => setTab(i)}
                    className={`flex items-center justify-center gap-2 rounded-lg py-3 font-semibold transition-colors ${
                      tab === i ? "gold-bg shadow-sm" : "bg-surface-2/70 text-muted hover:bg-surface-2"
                    } ${tab !== i && i === nextStep ? "animate-pulse ring-2 ring-[#b8901f]" : ""}`}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                        tab === i ? "bg-ink text-white" : "bg-white"
                      }`}
                    >
                      {i + 1}
                    </span>
                    {t}
                  </button>
                ))}
              </div>

              {/* Where they are: Type and Text are above, then the three steps. */}
              <div className="mt-3 flex items-center gap-3">
                {tab > 0 && (
                  <button type="button" className="shrink-0 rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-semibold" onClick={() => setTab(tab - 1)}>
                    ← Back
                  </button>
                )}
                <div className="min-w-0 flex-1">
                  <div className="h-2 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuemin={1} aria-valuemax={5} aria-valuenow={tab + 3} aria-label="Progress">
                    <div className="gold-bg h-full rounded-full transition-all" style={{ width: `${((tab + 3) / 5) * 100}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    Step {tab + 3} of 5: Type ✓ · Text {isValidPlateText(c) ? "✓" : "…"} · <strong>{tabs[tab]}</strong>
                    {tab < 2 ? ` · then ${tabs.slice(tab + 1).join(", ")}` : " · last step"}
                  </p>
                </div>
              </div>

              {stepError && (
                <p role="alert" className="mt-3 rounded-lg border border-[#f1c9a5] bg-[#fff5ec] p-3 text-sm font-semibold text-[#8a4a12]">
                  {stepError}, then carry on.
                </p>
              )}

              <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="mt-7">
                {tab === 0 && (
                  <>
                    <p className="mb-2 mt-5 text-sm font-semibold">{c.type === "show" ? "One plate or two? Tick the colours you want." : "Which plates do you need?"}</p>
                    {size.rearOnly ? (
                      <p className="rounded-xl border-2 border-[#b8901f] bg-gold-soft p-3 text-sm font-semibold">
                        Rear plate only. Motorbikes don&apos;t have a front plate.
                      </p>
                    ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {(["front", "rear"] as const).map((side) => {
                        const on = side === "front" ? showFront : showRear;
                        return (
                          <label
                            key={side}
                            className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3 transition-colors ${
                              on ? "border-[#b8901f] bg-gold-soft" : "border-line bg-white"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={on}
                              onChange={(e) => toggleNotRequired(side, !e.target.checked)}
                              className="h-5 w-5 accent-[#8a6812]"
                            />
                            <span className="font-semibold capitalize">{c.type === "show" ? (side === "front" ? "White plate" : "Yellow plate") : `${side} plate`}</span>
                          </label>
                        );
                      })}
                    </div>
                    )}
                  </>
                )}

                {tab === 1 && (
                  <>
                    <Heading
                      aside={
                        <button type="button" className="text-sm font-semibold text-gold underline" onClick={() => setHelp((h) => !h)} aria-expanded={help}>
                          {help ? "Hide help" : "Help me choose"}
                        </button>
                      }
                    >
                      Select Plate Style
                    </Heading>
                    {help && (
                      <div className="mb-4 grid gap-2 rounded-xl border border-[#e8d89a] bg-[#fdf8e7] p-3 sm:grid-cols-2">
                        <p className="text-sm font-semibold sm:col-span-2">What matters most to you?</p>
                        {STYLE_HELP.map(([want, id, why]) => (
                          <button
                            key={id}
                            type="button"
                            className={`rounded-lg border bg-white p-2 text-left text-sm ${c.style === id ? "border-[#b8901f] ring-2 ring-[#b8901f]/30" : "border-line"}`}
                            disabled={c.type === "show" && id !== "standard" && (fontOnlyPrinted || showTextLength(c.reg) > RAISED_SHOW_MAX)}
                            onClick={() => set({ style: id as PlateConfig["style"] })}
                          >
                            <strong>{want}</strong> → {styles.find((x) => x.id === id)?.name}
                            <span className="block text-xs text-muted">{why}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {c.type === "show" && !fontOnlyPrinted && showTextLength(c.reg) > RAISED_SHOW_MAX && (
                      <p role="note" className="mb-4 rounded-xl border-2 border-[#b8901f] bg-[#fdf8e7] p-3 text-sm">
                        <strong>ℹ️ 3D, 4D and gel fit up to {RAISED_SHOW_MAX} characters.</strong> Your text is longer, so it comes as a printed plate. Shorten it to unlock them.
                      </p>
                    )}
                    {fontOnlyPrinted && (
                      <div role="note" className="mb-4 rounded-xl border-2 border-[#b8901f] bg-[#fdf8e7] p-3 text-sm">
                        <strong>ℹ️ 3D, 4D and gel are only made in the standard plate font.</strong> The font you picked comes as a printed plate.
                        <button type="button" className="mt-2 block font-semibold text-gold underline" onClick={() => set({ font: undefined })}>
                          Switch to the standard plate font to unlock 3D and 4D
                        </button>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {styles.map((s) => {
                        const tooLong = c.type === "show" && s.id !== "standard" && showTextLength(c.reg) > RAISED_SHOW_MAX;
                        const off = (fontOnlyPrinted && s.id !== "standard") || tooLong;
                        return (
                        <label
                          key={s.id}
                          className={`relative rounded-xl border-2 p-3 text-center transition-colors ${off ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${
                            c.style === s.id ? "border-[#b8901f] bg-gold-soft" : "border-line bg-white hover:border-[#c9c6b8]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="plate-style"
                            checked={c.style === s.id}
                            disabled={off}
                            onChange={() => set({ style: s.id })}
                            className="absolute right-2 top-2 z-10 h-5 w-5 accent-[#8a6812]"
                          />
                          <span className="block rounded-lg bg-surface-2 p-2">
                            <PlatePreview
                              config={{ ...defaultConfig, style: s.id }}
                              side="rear"
                              label={s.name.split(" ")[0]}
                              className="w-full"
                            />
                          </span>
                          <span className="mt-2 block font-semibold">{s.name}</span>
                          {off && <span className="block text-[11px] font-bold text-[#8a4a12]">✕ {tooLong && !fontOnlyPrinted ? `Up to ${RAISED_SHOW_MAX} characters` : "Not available for this font"}</span>}
                          <span className="block text-xs text-muted">
                            {money(sizePrice(s, size, size.rearOnly ? "rear" : "pair"))} {size.rearOnly ? "plate" : "pair"}
                          </span>
                          {s.pair > styles[0].pair && !size.rearOnly && (
                            <span className="block text-[11px] font-semibold text-gold">+{money(s.pair - styles[0].pair)} vs {styles[0].name}</span>
                          )}
                          <LaunchPrice id={s.id} which={size.pairPriced || !size.rearOnly ? "pair" : "single"} extra={size.extra} className="mt-0.5 text-[11px] leading-tight" />
                        </label>
                        );
                      })}
                    </div>
                    <div className="mt-3 flex items-center gap-3 rounded-xl bg-surface p-3">
                      {STYLE_PHOTO[style.id] && (
                        <Image src={STYLE_PHOTO[style.id]} alt={`Close-up of ${style.name} letters from our workshop`} width={96} height={72} className="h-[72px] w-24 shrink-0 rounded-lg object-cover" />
                      )}
                      <p className="text-sm">
                        <strong>{style.name}:</strong> {style.blurb}
                      </p>
                    </div>

                    <Heading>Plate Material</Heading>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {materials.map((m) => (
                        <label
                          key={m.id}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3 ${
                            c.material === m.id ? "border-[#b8901f] bg-gold-soft" : "border-line bg-white hover:border-[#c9c6b8]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="material"
                            checked={c.material === m.id}
                            onChange={() => set({ material: m.id })}
                            className="mt-0.5 h-5 w-5 shrink-0 accent-[#8a6812]"
                          />
                          <span className="flex-1">
                            <span className="flex justify-between gap-2 font-semibold">
                              {m.name}
                              <span className={m.price ? "text-gold" : "text-muted"}>{m.price ? `+${money(m.price)}` : "Included"}</span>
                            </span>
                            <span className="block text-sm text-muted">{m.note}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </>
                )}

                {tab === 2 && (
                  <>
                    {c.type === "show" && (
                      <label className={`mb-5 flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 text-sm ${understood ? "border-[#1f7a3d] bg-[#f1faf3]" : "border-[#b42318] bg-[#fdecec]"}`}>
                        <input
                          type="checkbox"
                          checked={understood}
                          onChange={(e) => {
                            setUnderstood(e.target.checked);
                            setStepError("");
                          }}
                          className="mt-0.5 h-6 w-6 shrink-0 accent-[#8a6812]"
                        />
                        <span>
                          <strong>I understand this show plate is not road legal.</strong> It&apos;s for display only and I won&apos;t use it on a
                          car on the road.
                        </span>
                      </label>
                    )}
                    {!size.badge && (
                      <p className="mb-4 rounded-lg border border-line bg-surface p-3 text-sm text-muted">
                        {size.hex
                          ? "Hex plates have no room for a border or flag, so those options are switched off."
                          : `${size.short} plates have no room for a flag at the legal character size, so badges are switched off.`}
                      </p>
                    )}
                    <Heading>Plate Border</Heading>
                    {borders.map((b) => (
                      <Radio
                        key={b.id}
                        name="border"
                        checked={c.border === b.id}
                        onChange={() => set({ border: b.id })}
                        disabled={!size.border && b.id !== "none"}
                        label={b.id === "none" ? "None" : "Black"}
                        price={b.id === "none" ? undefined : extrasPrice.border}
                      />
                    ))}

                    <Heading aside="Only one badge per plate">Badge / Flag Options</Heading>
                    <Radio
                      name="badge"
                      boxed
                      checked={c.badge === "none"}
                      onChange={() => set({ badge: "none" })}
                      label="No Badge"
                    />
                    <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-muted">Printed badges</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {offeredBadges
                        .filter((b) => b.id !== "none")
                        .map((b) => (
                          <Radio
                            key={b.id}
                            name="badge"
                            boxed
                            checked={c.badge === b.id}
                            onChange={() => set({ badge: b.id })}
                            disabled={!size.badge}
                            label={b.name}
                            price={extrasPrice.badge}
                          />
                        ))}
                    </div>
                    {badge.green && (
                      <p className="mt-2 text-xs text-muted">The green strip is for zero-emission (fully electric) vehicles only.</p>
                    )}

                    <Heading>Plate Fixings</Heading>
                    {fixings.map((f) => (
                      <Radio
                        key={f.id}
                        name="fixing"
                        checked={c.fixing === f.id}
                        onChange={() => set({ fixing: f.id })}
                        label={f.name}
                        price={f.price || undefined}
                      />
                    ))}
                  </>
                )}
              </div>

              <button type="button" className="btn btn-gold mt-7 w-full rounded-lg" onClick={addToBasket}>
                {buttonLabel}
                {nextStep !== null && <span aria-hidden>›</span>}
              </button>
            </div>
          </section>

          {/* Preview & summary */}
          <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm lg:sticky lg:top-36">
            <h2 className="gold-bg px-6 py-3 font-display text-xl font-bold">Preview &amp; Summary</h2>
            <div className="p-5 sm:p-6">
              <button type="button" onClick={openZoom} className="relative mx-auto grid w-full max-w-md gap-3 text-left" aria-label="See your plates bigger">
                {showFront && (
                  <span className="block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Front</span>
                    <PlatePreview config={c} side="front" className={`w-full drop-shadow-md ${size.hex ? "" : "rounded-lg border border-line"}`} />
                  </span>
                )}
                {showRear && (
                  <span className="block">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Rear</span>
                    <PlatePreview config={c} side="rear" className="w-full drop-shadow-md" />
                  </span>
                )}
                <ZoomHint />
              </button>

              {/* The price and the button come straight after the plates, so they're
                  in view without scrolling; the details are underneath. */}
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <span className="font-display text-2xl font-bold">Total:</span>
                <span className="gold-text font-display text-4xl font-bold">{money(unitPrice(c))}</span>
              </div>
              <FreeGift />
              <KlarnaNote amount={unitPrice(c)} className="mt-3" />

              <button type="button" onClick={addToBasket} className="btn btn-dark mt-4 w-full rounded-lg">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" />
                </svg>
                {buttonLabel}
                {nextStep !== null && <span aria-hidden>›</span>}
              </button>
              <p className="mt-2 text-center text-xs text-muted">🔒 Secure checkout · Card, Apple Pay, Google Pay or Klarna</p>
              <SaveDesign config={c} />

              <div className="mt-4">
                <DispatchCountdown />
              </div>

              <dl className="mt-6 space-y-2.5 border-t border-line pt-4">
                {summary.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-muted">{k}:</dt>
                    <dd
                      className={`text-right font-semibold ${
                        k === "Plate Type" ? (c.type === "show" ? "text-[#b4580f]" : "text-[#1f7a3d]") : ""
                      }`}
                    >
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 border-t border-line pt-4">
                <p className="text-muted">Add-ons:</p>
                {addOns.length === 0 ? (
                  <p className="mt-1 text-sm text-muted">None</p>
                ) : (
                  <ul className="mt-1 space-y-1 text-sm">
                    {addOns.map(([name, price]) => (
                      <li key={name} className="flex justify-between">
                        <span>{name}</span>
                        <span className="font-semibold">+{money(price)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <dl className="mt-4 space-y-1 border-t border-line pt-4">
                <div className="flex justify-between">
                  <dt className="text-muted">Plates Total:</dt>
                  <dd className="font-semibold">{money(platesPrice)}</dd>
                </div>
                {addOns.length > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-muted">Add-ons:</dt>
                    <dd className="font-semibold">{money(unitPrice(c) - platesPrice)}</dd>
                  </div>
                )}
              </dl>
            </div>
          </section>
        </div>
      </div>

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your plates"
          className="fixed inset-0 z-50 flex flex-col bg-[#111] px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 text-white"
          onClick={() => setZoom(false)}
        >
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between">
            <p className="font-display text-lg font-bold">{plateText(c) || "Your plates"}</p>
            <button type="button" onClick={() => setZoom(false)} className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
              Close ✕
            </button>
          </div>
          <div className="mx-auto my-auto grid w-full max-w-3xl gap-6 py-6" onClick={(e) => e.stopPropagation()}>
            {fitsCar(c) && showFront ? (
              <div>
                <button
                  type="button"
                  onClick={() => setCarZoom((z) => (z + 1) % CAR_ZOOMS.length)}
                  className="block w-full overflow-hidden rounded-3xl"
                  aria-label={carZoom === CAR_ZOOMS.length - 1 ? "Zoom out" : "Zoom in on the plate"}
                  style={{ cursor: carZoom === CAR_ZOOMS.length - 1 ? "zoom-out" : "zoom-in" }}
                >
                  {/* Zooms in on the plate (it sits at about 50% across, 68% down the photo). */}
                  <div className="transition-transform duration-500 ease-out" style={{ transform: `scale(${CAR_ZOOMS[carZoom]})`, transformOrigin: "50% 68%" }}>
                    <CarPreview config={c} />
                  </div>
                </button>
                <p className="mt-2 text-center text-xs font-semibold text-white/70">
                  {carZoom === CAR_ZOOMS.length - 1 ? "Tap to zoom out" : "🔍 Tap the car to zoom in"}
                </p>
              </div>
            ) : (
              <>
                {showFront && <PlatePreview config={c} side="front" className="w-full drop-shadow-xl" />}
                {showRear && <PlatePreview config={c} side="rear" className="w-full drop-shadow-xl" />}
              </>
            )}
            <p className="text-center text-sm text-white/70">
              {style.name} · {c.type === "show" ? "Show plate, not for road use" : "Road legal, BS AU 145e"}
            </p>
          </div>
          <div className="mx-auto w-full max-w-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <p className="font-display text-3xl font-bold">{money(unitPrice(c))}</p>
              <button
                type="button"
                onClick={() => {
                  setZoom(false);
                  addToBasket();
                }}
                className="btn btn-gold flex-1 rounded-lg"
              >
                {buttonLabel}
                {nextStep !== null && <span aria-hidden>›</span>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Phones: the price and the button stay on screen while choosing. */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.25)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1 leading-tight">
            <p className="font-display text-2xl font-bold">{money(unitPrice(c))}</p>
            <p className="truncate text-xs text-muted">
              {style.name} · {size.rearOnly ? "rear plate" : c.which === "pair" ? "front & rear" : `${c.which} plate`}
            </p>
          </div>
          <button type="button" onClick={addToBasket} className="btn btn-gold shrink-0 rounded-lg px-5">
            {buttonLabel}
            {nextStep !== null && <span aria-hidden>›</span>}
          </button>
        </div>
      </div>
    </div>
  );
}
