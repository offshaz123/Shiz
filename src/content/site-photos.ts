/**
 * The photographs this site uses, and who took them.
 *
 * Every one is a real Unsplash photograph, chosen by hand rather than
 * fetched at request time. Three reasons it is a file rather than a call:
 *
 *  - A marketing page cannot afford a photograph that changes without
 *    anyone looking at it. A search for "barber" returns something odd
 *    often enough that nobody would notice until a prospect did.
 *  - The pages that use these are prerendered, so a live call would mean
 *    either a slower build or a slower page, for a picture that is not
 *    going to change.
 *  - The rate limit is then spent entirely on the preview generator, which
 *    genuinely does need a different photograph per business.
 *
 * (src/lib/stock-photos.ts is the other half of this: the cached pool the
 * generator draws from. Same source, different job.)
 *
 * THE RULES WE ARE UNDER
 *
 * Unsplash's API terms say the image must be served from their CDN rather
 * than copied onto our own, and the photographer must be credited with a
 * link. So `src` points at images.unsplash.com and every credit is on
 * /credits, linked from the footer. Nothing here is downloaded and
 * re-hosted, which is also why these cost us no bandwidth and no build
 * time.
 */

export type SitePhoto = {
  /** Unsplash's id, which is what /credits links to. */
  id: string;
  /** The photo's path on their CDN. */
  file: string;
  /** What is in it. Empty where the picture is decoration behind words. */
  alt: string;
  /** The photographer, credited by name. */
  by: string;
  /** Their Unsplash username, for the link. */
  username: string;
};

export const sitePhotos = {
  barber: {
    id: "QmH_pfIuojQ",
    file: "photo-1792735207211-a96ca7e6ea77",
    alt: "A row of barber chairs in a sunlit barbershop",
    by: "Waves Barbershop",
    username: "wavesbarbershop",
  },
  salon: {
    id: "Md_DhaFsnCQ",
    file: "photo-1634449571010-02389ed0f9b0",
    alt: "A stylist cutting a client's hair in a salon",
    by: "Lindsay Cash",
    username: "lindsayrc81",
  },
  restaurant: {
    id: "y-XZf_TNRms",
    file: "photo-1622021142947-da7dedc7c39a",
    alt: "A chef chopping vegetables in a restaurant kitchen",
    by: "Pylyp Sukhenko",
    username: "novokayn",
  },
  kitchen: {
    id: "0EkWTSFXwCc",
    file: "photo-1588416820614-f8d6ac6cea56",
    alt: "Pans on the stove in a professional kitchen",
    by: "Francisco Suarez",
    username: "fsuarez",
  },
  cafe: {
    id: "2PUwRmJOdNo",
    file: "photo-1620131810504-79cc8cb61a70",
    alt: "Two people at a table in a coffee shop",
    by: "shen liu",
    username: "mikeshen",
  },
  garage: {
    id: "Fd6osyVbtG4",
    file: "photo-1619642751034-765dfdf7c58e",
    alt: "Hands working on a car engine with a spanner",
    by: "Christian Buehner",
    username: "christianbuehner",
  },
  workshop: {
    id: "XP8o9_Arwqg",
    file: "photo-1771340012319-0b4fca008b54",
    alt: "A mechanic working on a car engine in a workshop",
    by: "Dextar Studio",
    username: "dextarstudio",
  },
  trades: {
    id: "qIgG4sprA1s",
    file: "photo-1787630551590-48debd4bd588",
    alt: "A hard hat and tools in a site container",
    by: "Oleg",
    username: "olezhanjudi",
  },
  gym: {
    id: "Il9YbhIBiOA",
    file: "photo-1741156229623-da94e6d7977d",
    alt: "Weights racked and ready in a gym",
    by: "Jakub Żerdzicki",
    username: "jakubzerdzicki",
  },
  kettlebells: {
    id: "uwk8IS-HfJ8",
    file: "photo-1597076537061-a6b58163aa45",
    alt: "Kettlebells lined up on a gym floor",
    by: "Ambitious Studio* | Rick Barrett",
    username: "weareambitious",
  },
  shop: {
    id: "P3pI6xzovu0",
    file: "photo-1441986300917-64674bd600d8",
    alt: "The inside of a clothes shop",
    by: "Clark Street Mercantile",
    username: "mercantile",
  },
  shopRacks: {
    id: "qnKhZJPKFD8",
    file: "photo-1441984904996-e0b6ba687e04",
    alt: "Hanging rails in a boutique",
    by: "Clark Street Mercantile",
    username: "mercantile",
  },
  property: {
    id: "MTLo8L8L5i4",
    file: "photo-1651964723487-722c8acc07d6",
    alt: "A terrace of houses in Islington, London",
    by: "Daniil Korbut",
    username: "rtriangle",
  },
} satisfies Record<string, SitePhoto>;

export type PhotoKey = keyof typeof sitePhotos;

const CDN = "https://images.unsplash.com";

/**
 * One photograph at one width.
 *
 * `auto=format` is what makes this worth doing: their CDN reads the
 * browser's Accept header and sends AVIF or WebP to anything that takes it
 * and JPEG to anything that does not, so we get modern formats without
 * converting or storing a thing.
 *
 * Quality 72 rather than the default 80. These sit behind text at low
 * opacity; the difference is invisible and the file is a third smaller,
 * which on a phone on mobile data is the only number that matters.
 */
export function photoUrl(photo: SitePhoto, width: number, height?: number): string {
  const size = height ? `&h=${height}&fit=crop&crop=entropy` : "&fit=max";
  return `${CDN}/${photo.file}?auto=format&q=72&w=${width}${size}`;
}

/**
 * The same photograph at several widths, so the browser takes the one it
 * needs. Worth it here because a card photograph on a phone is a quarter
 * the width of the same card on a desktop.
 */
export function photoSrcSet(photo: SitePhoto, widths: number[], ratio?: number): string {
  return widths
    .map((w) => `${photoUrl(photo, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`)
    .join(", ");
}

/** Everyone to credit, in one list, for /credits. */
export function allCredits(): SitePhoto[] {
  const seen = new Set<string>();
  return Object.values(sitePhotos as Record<string, SitePhoto>).filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}

/**
 * A stable photograph for something that has a slug but no picture of its
 * own, such as a blog post.
 *
 * Picked from the slug rather than stored, so every post written from now
 * on gets one without anybody having to choose, and the same post always
 * gets the same picture. That only works because every photograph in this
 * file is a small business at work — the subject of every article on the
 * site — so there is no pairing here that can be actively wrong, only ones
 * that are less apt than a hand-picked choice would be.
 *
 * Anything that deserves a specific picture should be given one explicitly
 * instead of relying on this.
 */
export function photoForSlug(slug: string): SitePhoto {
  const keys = Object.keys(sitePhotos) as PhotoKey[];
  let n = 0;
  for (let i = 0; i < slug.length; i += 1) n = (n * 31 + slug.charCodeAt(i)) % 100000;
  return sitePhotos[keys[n % keys.length]];
}
