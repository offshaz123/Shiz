import { currentSeason } from "./seasonal";
// Everything about the business in one place. Change these and the whole
// site updates. Anything marked TODO still needs the real details.
export const site = {
  name: "PlatedUp",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://platedup.co.uk",
  description:
    "Design and order fully road-legal 2D, 3D gel and 4D number plates. Premium materials, free tracked delivery from £39.99 and 100% DVLA compliant.",
  // TODO: real contact details
  email: "info@platedup.co.uk",
  // WhatsApp number in international format without the + (447…).
  whatsapp: "447539559947",
  // Workshop address (shown publicly; not a home address).
  address: "PlatedUp, Barking IG11 9XY",
  // Printed on every plate alongside the business name (a legal requirement).
  postcode: "IG11 9XY",
  companyNumber: "",
  // When someone replies on WhatsApp. The shop itself takes orders 24/7.
  hours: "Mon–Fri 9am–6pm, Sat 10am–2pm",
  dispatchCutoff: "2pm",
  instagram: "https://www.instagram.com/platedupltd",
  instagramHandle: "@platedupltd",
} as const;

export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hi PlatedUp, I'm a customer and I need some help",
)}`;

// The menu along the top. "Number Plates" opens the big menu (menu below);
// the others are plain links or a short list.
export type NavLink = { href: string; label: string; note?: string };
export type NavItem = { label: string; href?: string; items?: NavLink[]; mega?: boolean };

export const nav: NavItem[] = [
  { label: "Number Plates", href: "/design", mega: true },
  { label: "Private Plates", href: "/private-plates" },
  { label: "Reviews", href: "/reviews" },
  { label: "Trade", href: "/trade" },
  {
    label: "Help",
    items: [
      { href: "/faqs", label: "FAQs" },
      { href: "/track", label: "Track my order" },
      { href: "/upload-documents", label: "Upload documents" },
      { href: "/delivery", label: "Delivery" },
      { href: "/returns-policy", label: "Returns" },
      { href: "/legal", label: "Legal & compliance" },
      { href: "/contact", label: "Contact us" },
    ],
  },
  {
    label: "About",
    items: [
      { href: "/about", label: "About us" },
      { href: "/blog", label: "Blog" },
    ],
  },
];

// The big "Number Plates" menu: styles and sizes on the left, badges and
// flags in the middle (shown on a plate), accessories on the right.
export const plateMenu = {
  make: [
    { href: "/design", label: "Plate Builder", note: "Design yours with a live preview" },
    { href: "/design?type=show", label: "Show Plates", note: "Any name or text, not road legal" },
  ],
  styles: [
    { href: "/2d-printed-plates", label: "Standard Printed" },
    { href: "/3d-gel-plates", label: "3D Gel" },
    { href: "/4d-plates", label: "4D 3mm & 5mm" },
    { href: "/design?style=5mm-gel", label: "5M Gel" },
    { href: "/design?style=7mm-gel", label: "7M Gel" },
  ],
  sizes: [
    { href: "/design", label: "Standard Car" },
    { href: "/design?size=hex5", label: "Hex Plates" },
    { href: "/design?size=motorbike", label: "Motorbike" },
    { href: "/design?size=square", label: "4x4 / Import" },
  ],
  badges: [
    { badge: "uk", label: "UK Flag" },
    { badge: "eng", label: "England Flag" },
    { badge: "green", label: "Green Strip (EV)" },
    { badge: "border", label: "Black Border" },
  ],
  accessories: [
    { href: "/design?fixing=pads", label: "Sticky Fixing Pads" },
    { href: "/design?fixing=screws", label: "Screws & Caps" },
    { href: "/design?fixing=both", label: "Pads & Screws Kit" },
  ],
} as const;

export const policyLinks = [
  { href: "/legal", label: "DVLA Compliance" },
  { href: "/delivery", label: "Delivery Policy" },
  { href: "/returns-policy", label: "Returns Policy" },
  { href: "/terms-conditions", label: "Terms & Conditions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
] as const;

// A "next" address to return to after logging in, only if it's a page on
// this site ("/checkout"). Blocks tricks like "//evil.com" or "/\evil.com".
export function safeNext(next: unknown) {
  return typeof next === "string" && /^\/(?![\/\\])[^\\\s]*$/.test(next) ? next : "";
}

// The offer in the gold bar at the top of every page. Set to null to hide it.
// The code is today's seasonal 10% code (lib/seasonal), which changes by
// itself (NEWYEAR27, LOVE27, EASTER27, SUMMER27, XMAS27...). WELCOME10 still
// works too (Admin → Discount codes).
export const announcement: { readonly text: string; readonly code: string } | null = {
  get text() {
    return `10% OFF · ${currentSeason().name} sale`;
  },
  get code() {
    return currentSeason().code;
  },
};

// Advert and analytics tags. These IDs are public (they show in every page),
// so they live here rather than in the Hostinger settings. Leave one empty
// to switch that tag off. Nothing loads until a visitor accepts cookies.
export const tracking = {
  // Google Analytics 4 measurement ID, e.g. "G-ABC123XYZ".
  googleAnalyticsId: "G-4K6ZCCYTQ9",
  // Google Ads: conversion ID ("AW-123456789") and the label of the purchase conversion.
  googleAdsId: "AW-18529107725",
  googleAdsPurchaseLabel: "CbatCO_k26QdEI3-roNF",
  // TikTok Pixel ID: TikTok Ads Manager → Tools → Events → Web events. Sales
  // from the server also need TIKTOK_ACCESS_TOKEN in the Hostinger settings.
  tiktokPixelId: "DBCIVQ3C77UCF2HDIPSG",
  // Microsoft Clarity project ID (clarity.microsoft.com → the project's
  // address): anonymous recordings and heatmaps of visits, to see where
  // people leave. Only after "Accept".
  clarityId: "z3sc0lemd7",
};

// The TikTok Live sale: buy a 3D gel (or above) pair and claim ONE FREE show plate per order
// (standard style, any name or text), plus 10% off with the code and the
// free surprise gift in every order. Set `ends` to switch it off by itself,
// or set liveSale to null to end it now.
// The code shown with it is today's seasonal 10% code (lib/seasonal).
export const liveSale: { readonly name: string; readonly code: string; ends: string } | null = {
  // Named after the Boxing Day sale while that is on.
  get name() {
    return currentSeason().name === "Boxing Day" ? "Boxing Day Sale" : "TikTok Live Sale";
  },
  get code() {
    return currentSeason().code;
  },
  ends: "2027-01-04T23:59:00Z",
};

// When the offer on show stops: the short sale's own end if there is one, else the live sale's.
export const offerEnds = (now = Date.now()) => currentSeason(now).until ?? (liveSale ? Date.parse(liveSale.ends) : null);

export const isLiveSaleOn = (now = Date.now()) => Boolean(liveSale && now < Date.parse(liveSale.ends));
