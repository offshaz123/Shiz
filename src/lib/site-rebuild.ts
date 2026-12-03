/**
 * Pulling a business out of its own website.
 *
 * The scanner already downloads the whole homepage to run its checks, then
 * keeps three findings and throws the rest away. Inside that page is the
 * business itself: its name, its logo, its own words for what it does, its
 * photographs, its phone number. Everything needed to show somebody their
 * own site rebuilt, rather than a template with their name dropped into it.
 *
 * Nothing here is invented. Every field comes off their page or comes back
 * empty, because the whole pitch is "this is yours, working properly", and
 * one made-up service on a page with their name at the top ends that
 * conversation before it starts.
 *
 * Pure string work, no network, so it can be tested against saved pages
 * without waiting on anybody's server.
 */

export type Rebuilt = {
  /** What they call themselves. */
  name: string;
  /** The one line under the name, in their words. */
  tagline: string;
  /** Absolute URL of their logo, when the page makes one obvious. */
  logo: string;
  /** What they do, in their own headings. At most six. */
  services: string[];
  /** Absolute URLs of photographs worth showing, biggest first. At most six.
   *  Never includes the logo, so the hero cannot end up being it. */
  images: string[];
  /** The colour the site itself declares, for the rebuilt page to borrow. */
  colour: string;
  phone: string;
  email: string;
  /** A paragraph about them, theirs. */
  about: string;
  /** The offer bar off the top of their own site, where they run one.
   *  Theirs, word for word, so the rebuilt page is not inventing a sale. */
  promo: string;
  /** The year they say they started, when the page says it. */
  since: string;
  /** What their own page claims about reviews, when it claims anything.
   *  Read from schema.org markup, which is the only place on a page where
   *  these two numbers mean what they say. */
  rating: string;
  reviewCount: string;
  /** Their postal address, when the page declares one in schema.org
   *  markup. Only from there: a loose text match for something
   *  address-shaped finds the accountant's address in the footer, and
   *  a rebuilt page that puts the wrong address on a business is the
   *  single worst mistake this generator could make. */
  address: string;
  /** Opening hours, in their own words, when the markup carries them.
   *  Shown on a restaurant or a salon rebuild, where "are they open"
   *  is the only question the visitor has. */
  hours: string;
};

const EMPTY: Rebuilt = {
  name: "",
  tagline: "",
  logo: "",
  services: [],
  images: [],
  colour: "",
  phone: "",
  email: "",
  about: "",
  promo: "",
  since: "",
  rating: "",
  reviewCount: "",
  address: "",
  hours: "",
};

/** Tags whose contents are never page text. */
function stripNoise(html: string): string {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
}

/** HTML to the words a person would read. */
export function text(fragment: string): string {
  return fragment
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;|&rsquo;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function attr(tag: string, name: string): string {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  const raw = (m?.[2] ?? m?.[3] ?? m?.[4] ?? "").trim();
  // An address written in HTML has its ampersands escaped, so a lazy-loaded
  // image comes out as ...?url=x&amp;w=3840 and fetches nothing. Decoded
  // here rather than at every call site, because every attribute this file
  // reads is either a URL or a piece of text and both want it.
  return raw
    .replace(/&amp;/gi, "&")
    .replace(/&#38;/g, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'");
}

/** One meta tag's content, by name or property. */
function meta(html: string, key: string): string {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const which = (attr(tag, "property") || attr(tag, "name")).toLowerCase();
    if (which === key.toLowerCase()) return text(attr(tag, "content"));
  }
  return "";
}

/** Relative to absolute, dropping anything that is not a real address. */
export function absolute(url: string, base: string): string {
  if (!url) return "";
  if (url.startsWith("data:")) return "";
  try {
    return new URL(url, base).toString();
  } catch {
    return "";
  }
}

/** The contents of every tag of one kind. */
function all(html: string, tag: string): string[] {
  const found = html.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi")) ?? [];
  return found.map((one) => text(one)).filter(Boolean);
}

/**
 * Their name.
 *
 * og:site_name first because it is the one field on a page that exists to
 * answer this. The title is next but has to be cut down: half the web ships
 * "Barton Tyres | Tyre Fitting in Manchester | Cheap Tyres Near You", and
 * only the first part of that is a name.
 */
function nameOf(html: string): string {
  const site = meta(html, "og:site_name");
  if (site) return site;

  const title = text((html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) ?? [])[1] ?? "");
  if (title) {
    const first = title.split(/\s*[|–—:]\s*/)[0]?.trim();
    // A first part that is plainly a slogan rather than a name.
    if (first && first.length >= 2 && first.length <= 60) return first;
  }

  const [h1] = all(html, "h1");
  return h1 && h1.length <= 60 ? h1 : "";
}

/** The line under the name: what they say about themselves, briefly. */
function taglineOf(html: string): string {
  for (const key of ["og:description", "description", "twitter:description"]) {
    const found = meta(html, key);
    if (found.length >= 20 && found.length <= 200) return found;
  }
  const [h1] = all(html, "h1");
  return h1 && h1.length <= 160 ? h1 : "";
}

/**
 * Their logo.
 *
 * An image whose own markup says it is one, which is how nearly every site
 * labels it, then the social preview image as a fallback. The social image
 * is often a photograph rather than a logo, so it is the second choice.
 */
/**
 * Their logo, or nothing.
 *
 * It used to fall back to og:image, which is wrong and looked it: an
 * og:image is the picture a site wants shown when it is shared on
 * social media, and for a salon that is a photograph of the salon. One
 * rebuilt page carried a 1080 by 720 photograph in the header where the
 * logo goes, which reads as a mistake because it is one.
 *
 * Nothing is the better answer. A page with no logo draws the business
 * name as a wordmark instead, which always looks deliberate; a page
 * with a photograph crammed into a logo-shaped box never does.
 *
 * A real logo is also wide rather than tall, and not enormous. A square
 * file the size of a photograph is a photograph, whatever its filename
 * happens to say.
 */
function logoOf(html: string, base: string): string {
  const imgs = html.match(/<img\b[^>]*>/gi) ?? [];
  for (const tag of imgs) {
    const hay = `${attr(tag, "src")} ${attr(tag, "alt")} ${attr(tag, "class")} ${attr(tag, "id")}`;
    if (!/logo|brand/i.test(hay)) continue;
    const src = absolute(attr(tag, "src") || attr(tag, "data-src"), base);
    if (!src) continue;
    const said = sizeFromUrl(src);
    // Tall, or as big as a photograph: not a logo, whatever it is called.
    if (said.w && said.h) {
      if (said.h > said.w) continue;
      if (said.w > 900 && said.h > 500) continue;
    }
    return src;
  }
  return "";
}

/** Words that are navigation furniture rather than something they sell. */
const NOT_A_SERVICE =
  /^(home|about|about us|contact|contact us|menu|blog|news|gallery|faqs?|reviews|testimonials|privacy|terms|cookies|basket|cart|checkout|log ?in|sign ?up|search|more|next|previous|back|read more|learn more|get in touch|book now|call us|follow us|newsletter|subscribe)$/i;

/**
 * Headings that are the furniture of a page rather than a thing they sell.
 *
 * The first version put "why choose us" and "our working process" on the
 * rebuilt page as though they were services, which is exactly the sort of
 * detail that tells somebody a machine made it. Matched loosely because
 * every site words them slightly differently.
 */
const SECTION_HEADING =
  /^(why (choose|use) us|our (working )?process|how it works|what we do|our services|services|our work|our team|meet the team|opening (hours|times)|find us|where we are|latest|recent work|get a quote|free quote|pricing|our prices)\b/i;

/** "Prices start from £50" and "Prices start from £100" are one heading
 *  repeated down a price list, not two different services. */
function familyOf(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[£$€]\s?[\d,.]+/g, "")
    .replace(/\b\d+\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * What they do, taken from their own headings.
 *
 * Headings rather than navigation, because a nav is mostly furniture and
 * the headings down a homepage are almost always the services, in the
 * order the business itself thinks they matter.
 */
function servicesOf(html: string): string[] {
  const seen = new Set<string>();
  const families = new Set<string>();
  const out: string[] = [];
  for (const heading of [...all(html, "h2"), ...all(html, "h3")]) {
    const clean = heading.replace(/\s+/g, " ").trim();
    const key = clean.toLowerCase();
    if (!clean || clean.length < 3 || clean.length > 60) continue;
    if (NOT_A_SERVICE.test(key) || SECTION_HEADING.test(key) || seen.has(key)) continue;
    // One per family, so a price list does not fill the whole section.
    const family = familyOf(clean);
    if (family.length < 3 || families.has(family)) continue;
    seen.add(key);
    families.add(family);
    out.push(clean);
    if (out.length === 6) break;
  }
  return out;
}

/** Tells an icon, a tracking pixel or a payment badge from a photograph. */
const NOT_A_PHOTO = /icon|sprite|logo|badge|pixel|spacer|placeholder|avatar|flag|payment|visa|mastercard|paypal|klarna|stripe|trustpilot|\.svg(\?|$)/i;

/**
 * Theme furniture.
 *
 * Every bought template ships with a folder of decorative files — blobs
 * behind a heading, a wave along the bottom of a section, a scattering
 * of dots. They are images by the standard of an img tag and they are
 * nothing by the standard of a person looking at the page.
 *
 * This was the bug Walid caught on the physiotherapy clinic. Their site
 * has nine photographs of treatment rooms and a hero shot, and the page
 * we sent them showed about-shape-1, about-shape-2 and wh-shape-5: three
 * grey smudges. He was right that it is worse than showing nothing,
 * because it is evidence that nobody looked.
 */
const DECORATION =
  /(^|[^a-z])(shapes?|patterns?|blobs?|waves?|dots?|dividers?|swirls?|decor|ornament|overlay|texture|frame|curve|squiggle|ellipse|scribble|brush|splash|grain|noise|mask|arrow)([^a-z]|$)/i;

/** Other people's marks: client logos, partner badges, awards. */
const SOMEBODY_ELSE =
  /(^|[^a-z])(clients?|partners?|brands?|sponsors?|logos?|awards?|accredit\w*|certific\w*|membership)([^a-z]|$)/i;

/**
 * How much a photograph is worth showing, from where it lives.
 *
 * Document order is the wrong order. A template puts its decoration
 * first and its content last, so taking the first six images off the
 * page is close to taking the six least useful ones — which is exactly
 * what happened. Folder names are a better signal than position: a site
 * that keeps nine files under /services/ is telling you what it is
 * proud of.
 */
function worthShowing(src: string): number {
  // The path only. Scoring the whole address lets the domain decide:
  // every picture on cliniccare.co.uk would read as a photograph of the
  // clinic, and every picture on teamplumbing.com as a photograph of
  // the team, which makes the ranking noise.
  const path = src.toLowerCase().replace(/^[a-z]+:\/\/[^/]+/, "");
  if (/gallery|portfolio|\bwork\b|project|case-?stud|before|after|treatment|service/.test(path)) return 4;
  if (/hero|banner|feature|showcase|\bmain\b|slider|carousel/.test(path)) return 3;
  if (/about|team|staff|clinic|practice|studio|salon|premises|interior|shop|van|fleet/.test(path)) return 2;
  // Blog thumbnails are usually bought stock, so they are the last resort
  // rather than excluded: a page with nothing else is better with them.
  if (/blog|news|article|post/.test(path)) return 0;
  return 1;
}

/**
 * How big the file says it is, when the address says so.
 *
 * Plenty of image servers put the size in the path — Treatwell writes
 * w133.h40, WordPress writes -150x150, others put it in the query. The
 * img tag itself often carries no width or height at all, so without
 * reading the address there is nothing to judge by.
 *
 * This is how a 133 by 40 pixel logo belonging to the booking site
 * ended up stretched across a full-width hero as a grey blur. It was
 * the first image on the page, nothing said it was small, and so it won.
 *
 * Returns 0 when the address does not say, which is treated as unknown
 * rather than as small.
 */
function sizeFromUrl(src: string): { w: number; h: number } {
  const marked = src.match(/[._-]w(\d{2,5})[._-]h(\d{2,5})\b/i);
  if (marked) return { w: Number(marked[1]), h: Number(marked[2]) };
  const dims = src.match(/[-_/](\d{2,5})x(\d{2,5})\.(?:jpe?g|png|webp|avif|gif)/i);
  if (dims) return { w: Number(dims[1]), h: Number(dims[2]) };
  try {
    const q = new URL(src, "https://x.test").searchParams;
    const w = Number(q.get("w") ?? q.get("width") ?? 0);
    const h = Number(q.get("h") ?? q.get("height") ?? 0);
    if (w || h) return { w, h };
  } catch {
    /* not a URL we can read; unknown is the right answer */
  }
  return { w: 0, h: 0 };
}

/** Too small to be a photograph of anything. */
const SMALLEST = 200;

/** The largest candidate in a srcset, which is the one worth showing. */
function biggestIn(srcset: string): string {
  let best = "";
  let widest = -1;
  for (const part of srcset.split(",")) {
    const [url, size] = part.trim().split(/\s+/);
    if (!url) continue;
    const w = size?.endsWith("w") ? Number(size.slice(0, -1)) : 0;
    if (w >= widest) {
      widest = w;
      best = url;
    }
  }
  return best;
}

function imagesOf(html: string, base: string): string[] {
  const found: { src: string; score: number }[] = [];
  const seen = new Set<string>();

  for (const tag of html.match(/<img\b[^>]*>/gi) ?? []) {
    // srcset first: a lazy-loading template often puts a blurred
    // placeholder in src and the real photograph in the set.
    const set = attr(tag, "srcset") || attr(tag, "data-srcset");
    const raw =
      (set && biggestIn(set)) ||
      attr(tag, "src") ||
      attr(tag, "data-src") ||
      attr(tag, "data-lazy-src") ||
      attr(tag, "data-original");
    const src = absolute(raw, base);
    if (!src || seen.has(src)) continue;
    if (NOT_A_PHOTO.test(src) || DECORATION.test(src) || SOMEBODY_ELSE.test(src)) continue;
    // Anything declared tiny is furniture — by the tag where it says so,
    // and by the address where the tag does not.
    const w = Number(attr(tag, "width") || 0);
    const h = Number(attr(tag, "height") || 0);
    if ((w && w < 150) || (h && h < 150)) continue;
    const said = sizeFromUrl(src);
    if ((said.w && said.w < SMALLEST) || (said.h && said.h < SMALLEST)) continue;
    seen.add(src);
    found.push({ src, score: worthShowing(src) });
  }

  // Hero photographs are very often a CSS background rather than an img,
  // so a page can have a perfectly good main image and no img tag for it.
  for (const match of html.matchAll(/background(?:-image)?\s*:\s*url\(\s*['"]?([^'")]+)/gi)) {
    const src = absolute(match[1], base);
    if (!src || seen.has(src)) continue;
    if (!/\.(jpe?g|png|webp|avif)(\?|$)/i.test(src)) continue;
    if (NOT_A_PHOTO.test(src) || DECORATION.test(src) || SOMEBODY_ELSE.test(src)) continue;
    const small = sizeFromUrl(src);
    if ((small.w && small.w < SMALLEST) || (small.h && small.h < SMALLEST)) continue;
    seen.add(src);
    found.push({ src, score: worthShowing(src) });
  }

  // Best first, and document order within a score so a run of service
  // photographs stays in the order the business put them in.
  return found
    .map((f, i) => ({ ...f, i }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, 12)
    .map((f) => f.src);
}

/** The colour the site declares for itself, so the rebuild is recognisably theirs. */
function colourOf(html: string): string {
  const declared = meta(html, "theme-color");
  if (/^#[0-9a-f]{3,8}$/i.test(declared)) return declared;

  // Otherwise the most-used hex in the page's own inline styles, which is
  // usually the brand colour because it is on every button.
  const counts = new Map<string, number>();
  for (const hex of html.match(/#[0-9a-fA-F]{6}\b/g) ?? []) {
    const key = hex.toLowerCase();
    // Black, white and the near-greys are not a brand colour.
    const r = parseInt(key.slice(1, 3), 16);
    const g = parseInt(key.slice(3, 5), 16);
    const b = parseInt(key.slice(5, 7), 16);
    const spread = Math.max(r, g, b) - Math.min(r, g, b);
    if (spread < 24) continue;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  let best = "";
  let most = 0;
  for (const [hex, n] of counts) {
    if (n > most) {
      most = n;
      best = hex;
    }
  }
  return best;
}

/**
 * Numbers that are on a page but are not anybody's phone number.
 *
 * Found the hard way. A real coffee shop's site had
 * tel:+11234567890 in it — the placeholder a theme ships with, left
 * in — and the rebuilt page put it on a button saying "call us". A
 * page with somebody's name at the top telling their customers to
 * ring 123 456 7890 is worse than a page with no number at all, so
 * anything this obviously fake is treated as no number found.
 *
 * Deliberately narrow. It catches the handful of numbers that appear
 * in every theme and tutorial, not anything merely unusual: a real
 * business with a memorable number should keep it.
 */
function isPlaceholderPhone(digits: string): boolean {
  const bare = digits.replace(/\D/g, "");
  if (bare.length < 7) return true;

  // Compared with the country code and any trunk zero taken off, so
  // +1 123 456 7890, +44 1234 567890 and 01234567890 are all seen as
  // the same counting sequence rather than three different numbers.
  const national = bare
    .replace(/^(?:00)?(?:44|1)(?=\d{7,})/, "")
    .replace(/^0+/, "");

  for (const form of new Set([bare, national])) {
    if (!form) continue;
    // Counting up or down: 1234567890, 0987654321.
    if ("1234567890".includes(form) || "0987654321".includes(form)) return true;
    // One digit over and over.
    if (/^(\d)\1{6,}$/.test(form)) return true;
    // 555-01xx is reserved for fiction in North America, and 555
    // numbers generally are what every tutorial uses.
    if (/^\d{3}5550\d{3}$/.test(form) || /^555\d{7}$/.test(form)) return true;
    // The ones that ship in themes verbatim.
    if (/^(1800123456|1234567890|9876543210)$/.test(form)) return true;
  }
  return false;
}

function phoneOf(html: string): string {
  const tel = html.match(/href\s*=\s*["']tel:([^"']+)["']/i);
  if (tel) {
    const found = decodeURIComponent(tel[1]).replace(/\s+/g, " ").trim();
    if (!isPlaceholderPhone(found)) return found;
  }
  const loose = text(stripNoise(html)).match(/\b0\d[\d\s()-]{8,13}\d\b/);
  if (!loose) return "";
  const found = loose[0].replace(/\s+/g, " ").trim();
  return isPlaceholderPhone(found) ? "" : found;
}

function emailOf(html: string): string {
  const mailto = html.match(/href\s*=\s*["']mailto:([^"'?]+)/i);
  return mailto ? mailto[1].trim().toLowerCase() : "";
}

/**
 * A paragraph about them.
 *
 * The longest one on the page that reads like prose. Short paragraphs are
 * captions and labels; very long ones are terms and conditions.
 */
function aboutOf(html: string): string {
  let best = "";
  for (const para of all(html, "p")) {
    if (para.length < 80 || para.length > 500) continue;
    if (/cookie|privacy|terms|copyright|all rights reserved/i.test(para)) continue;
    if (para.length > best.length) best = para;
  }
  return best;
}

/**
 * The offer they are already running, off the bar at the top of their site.
 *
 * Taken word for word rather than written, because an offer is a promise
 * about money and the only safe one to put on a mock-up of their site is
 * the one they are making themselves.
 */
const OFFER = /(\d+\s?%\s?off|free (uk )?(tracked )?delivery|free (quote|survey|consultation|fitting)|same day|next day|\bsale\b|discount code|use code)/i;

function promoOf(html: string): string {
  // The usual places a site puts one, in the order they are usually used.
  const bars =
    html.match(
      /<(div|p|span|section|header|aside)\b[^>]*(announcement|promo|topbar|top-bar|offer|banner|ticker|marquee)[^>]*>([\s\S]{0,400}?)<\/\1>/gi,
    ) ?? [];
  for (const bar of bars) {
    const words = text(bar);
    if (words.length >= 8 && words.length <= 140 && OFFER.test(words)) return words;
  }
  return "";
}

/** The year they say they started. */
function sinceOf(html: string): string {
  const m = text(html).match(/\b(?:since|established|est\.?|trading since)\s+((?:19|20)\d{2})\b/i);
  if (!m) return "";
  const year = Number(m[1]);
  const now = new Date().getFullYear();
  return year >= 1900 && year <= now ? m[1] : "";
}

/**
 * Their own review numbers, from schema.org markup only.
 *
 * Loose text matching finds "4.9" next to the word reviews on pages where
 * it means something else entirely, and a wrong star rating on a page with
 * their name on it is worse than no star rating.
 */
function reviewsOf(html: string): { rating: string; count: string } {
  const rating = html.match(/"ratingValue"\s*:\s*"?([0-9](?:\.[0-9])?)"?/i);
  const count = html.match(/"(?:reviewCount|ratingCount)"\s*:\s*"?(\d{1,6})"?/i);
  return { rating: rating?.[1] ?? "", count: count?.[1] ?? "" };
}

/**
 * Where they are, from schema.org markup only.
 *
 * The same rule as the review numbers, for a stronger reason. A loose
 * match for something address-shaped finds the web designer's address
 * in the footer, the accountant's in the small print, or the address
 * of the first business in a directory listing. Putting the wrong
 * address on a rebuilt page with somebody's name at the top is the
 * worst thing this generator could do, so it reads the one place on a
 * page where an address means what it says, and otherwise says
 * nothing.
 */
function addressOf(html: string): string {
  const block = html.match(/"address"\s*:\s*\{([^}]{0,400})\}/i);
  if (!block) return "";
  const parts: string[] = [];
  for (const key of ["streetAddress", "addressLocality", "addressRegion", "postalCode"]) {
    const found = block[1].match(new RegExp(`"${key}"\\s*:\\s*"([^"]{1,80})"`, "i"));
    if (found?.[1]) parts.push(text(found[1]).trim());
  }
  const joined = parts.filter(Boolean).join(", ").slice(0, 160);
  // One fragment on its own is usually a town with no street, which
  // reads as a guess rather than an address.
  return parts.length >= 2 ? joined : "";
}

/**
 * Opening hours, when the markup declares them.
 *
 * Turned into the shorthand a person writes rather than the schema
 * form: "Mo-Fr 09:00-17:30" becomes "Mon to Fri, 9am to 5:30pm". A
 * rebuilt page for a salon or a takeaway lives or dies on whether the
 * visitor can see at a glance that it is open.
 */
function hoursOf(html: string): string {
  const found = html.match(/"openingHours"\s*:\s*"([^"]{3,120})"/i);
  if (!found) return "";
  const DAYS: Record<string, string> = {
    mo: "Mon", tu: "Tue", we: "Wed", th: "Thu", fr: "Fri", sa: "Sat", su: "Sun",
  };
  const said = (clock: string) => {
    const [h, m] = clock.split(":").map(Number);
    if (!Number.isFinite(h)) return clock;
    const hour = h % 12 === 0 ? 12 : h % 12;
    const half = m ? `:${String(m).padStart(2, "0")}` : "";
    return `${hour}${half}${h < 12 ? "am" : "pm"}`;
  };
  const parts = found[1].trim().split(/\s+/);
  const days = (parts[0] ?? "").toLowerCase();
  const times = parts[1] ?? "";
  const [from, to] = times.split("-");
  if (!from || !to) return "";
  const range = days
    .split("-")
    .map((d) => DAYS[d.slice(0, 2)] ?? "")
    .filter(Boolean);
  if (range.length === 0) return "";
  const when = range.length === 2 ? `${range[0]} to ${range[1]}` : range[0];
  return `${when}, ${said(from)} to ${said(to)}`;
}

/**
 * Their other pages, worth reading for the rebuild.
 *
 * The homepage alone gives one screen of material, which is why the
 * first rebuilt version read as a leaflet next to a real website. A
 * services page and an about page have the words a business actually
 * uses about itself, and pictures the homepage never shows.
 *
 * Same site only, three at most, and each kind only once. Following
 * every link on a site would be a crawl, which is a different thing
 * from reading the few pages a person would read.
 */
const WORTH_READING: { kind: string; test: RegExp }[] = [
  { kind: "services", test: /\/(services?|what-we-do|treatments?|products?|shop|packages?|pricing|prices)(\/|$|\?)/i },
  { kind: "about", test: /\/(about|about-us|our-story|who-we-are|meet-the-team)(\/|$|\?)/i },
  { kind: "gallery", test: /\/(gallery|portfolio|our-work|projects?|case-stud|examples?)(\/|$|\?)/i },
];

/**
 * Pages that are never worth reading for this.
 *
 * Housekeeping, paperwork and anything behind a login. None of it has a
 * photograph of the business on it, and a basket page in particular is
 * a good way to end up reading somebody's checkout.
 */
const NOT_WORTH_READING =
  /\/(basket|cart|checkout|login|signin|sign-in|register|account|my-account|wishlist|track|returns?|refund|delivery|shipping|privacy|terms|legal|cookie|disclaimer|sitemap|search|feed|rss|tag|author|wp-admin|wp-login|upload|faqs?|blog\/.+|news\/.+)(\/|$|\?)/i;

/**
 * How many of their pages to read.
 *
 * Raised from three. PlatedUp sells number plates from /3d-gel-plates,
 * /4d-plates and /2d-printed-plates, none of which look like the word
 * "services", so the old list found their About page and nothing else
 * — two photographs for the whole rebuild. The pages a business thinks
 * matter are the ones in its own navigation, whatever they are called.
 *
 * Each one is a request to somebody else's server while a prospect
 * waits, so they are fetched together and six is the ceiling.
 */
const MOST_PAGES = 6;

export function otherPages(html: string, baseUrl: string): string[] {
  let origin = "";
  try {
    origin = new URL(baseUrl).origin;
  } catch {
    return [];
  }

  const clean = stripNoise(html);
  const seen = new Set<string>();
  const ranked: { href: string; rank: number; order: number }[] = [];
  let order = 0;

  for (const m of clean.matchAll(/href\s*=\s*["']([^"'#]+)["']/gi)) {
    const href = absolute(m[1], baseUrl);
    if (!href || !href.startsWith(origin)) continue;
    // Files are not pages, and neither is the build output.
    if (/\.(pdf|jpe?g|png|gif|webp|svg|zip|docx?|xlsx?|css|js|woff2?|ico|xml|txt)(\?|$)/i.test(href)) continue;

    const path = href.slice(origin.length) || "/";
    if (path === "/" || seen.has(href)) continue;
    if (/^\/(_next|_nuxt|static|assets|cdn-cgi)\//i.test(path)) continue;
    if (NOT_WORTH_READING.test(path)) continue;
    // One level down only. A product page is worth reading; the fourth
    // page of a blog archive is not.
    if ((path.match(/\//g) ?? []).length > 2) continue;

    const known = WORTH_READING.findIndex((w) => w.test.test(path));
    seen.add(href);
    // Pages whose names we recognise first, then everything else in the
    // order the site itself lists it — which is its navigation, and so
    // the business's own answer to what matters.
    ranked.push({ href, rank: known === -1 ? WORTH_READING.length : known, order: order++ });
  }

  ranked.sort((a, b) => a.rank - b.rank || a.order - b.order);
  return ranked.slice(0, MOST_PAGES).map((r) => r.href);
}

/**
 * Two pages of theirs, read as one business.
 *
 * The homepage decides the name, the look and the headline, because
 * that is what it is for. Everything countable — services, pictures —
 * is added to from the rest, because more of their own material is
 * exactly what the rebuild was short of.
 */
export function merge(main: Rebuilt, extra: Rebuilt[]): Rebuilt {
  const services = [...main.services];
  const images = [...main.images];

  for (const other of extra) {
    for (const s of other.services) {
      if (services.length < 9 && !services.some((have) => have.toLowerCase() === s.toLowerCase())) {
        services.push(s);
      }
    }
    for (const src of other.images) {
      // Twenty rather than twelve: six pages of a shop can carry real
      // photographs on every one, and the page has room for them —
      // hero, six service cards, eight in the showcase and a gallery.
      if (images.length < 20 && !images.includes(src) && src !== main.logo) images.push(src);
    }
  }

  return {
    ...main,
    services,
    images,
    // The longest honest paragraph about them, wherever it was found.
    about: [main.about, ...extra.map((e) => e.about)].reduce(
      (best, one) => (one.length > best.length ? one : best),
      "",
    ),
    phone: main.phone || extra.map((e) => e.phone).find(Boolean) || "",
    email: main.email || extra.map((e) => e.email).find(Boolean) || "",
    // A contact page carries the address and the hours far more often
    // than a homepage does, and those two are what make an honest FAQ
    // possible on the rebuilt page.
    address: main.address || extra.map((e) => e.address).find(Boolean) || "",
    hours: main.hours || extra.map((e) => e.hours).find(Boolean) || "",
  };
}

/**
 * Everything the rebuilt page needs, off their own homepage.
 *
 * Never throws and never guesses. A field it cannot find comes back empty
 * and the page simply leaves that part out.
 */
export function rebuildFrom(html: string, baseUrl: string): Rebuilt {
  if (!html || html.length < 200) return EMPTY;
  const clean = stripNoise(html);

  const logo = logoOf(clean, baseUrl);
  // The social preview image is very often the logo on a coloured
  // background. Behind a hero heading that reads as a mistake, so anything
  // the page uses as its logo is kept out of the photographs.
  const images = imagesOf(clean, baseUrl).filter((src) => src !== logo);

  return {
    name: nameOf(clean),
    tagline: taglineOf(clean),
    logo,
    services: servicesOf(clean),
    images,
    // Colour reads the raw page: the brand hex usually lives in a style
    // block, which stripNoise has just removed.
    colour: colourOf(html),
    phone: phoneOf(clean),
    email: emailOf(clean),
    about: aboutOf(clean),
    promo: promoOf(clean),
    since: sinceOf(clean),
    // Reads the raw page: schema markup lives in a script tag, which
    // stripNoise has just taken out.
    rating: reviewsOf(html).rating,
    reviewCount: reviewsOf(html).count,
    address: addressOf(html),
    hours: hoursOf(html),
  };
}
