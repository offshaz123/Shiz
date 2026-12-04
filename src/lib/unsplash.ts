import { ENOUGH_PER_TOPIC, keepPhotos, stockCounts, TOPICS, type StockPhoto } from "./stock-photos";

/**
 * Filling the stock cupboard, a little at a time.
 *
 * Unsplash allows fifty requests an hour on a demo key, which is the
 * fact that shapes everything here. One search returns up to thirty
 * photographs for one request, so a handful of requests an hour fills
 * the cupboard in a day or two and then costs almost nothing to keep
 * topped up.
 *
 * It deliberately does less than it is allowed. Walid's words were
 * "not every hour, because that's going to be a lot of pictures" —
 * and he is right: a cupboard with four hundred pictures of
 * restaurants in it is not four hundred times more useful than one
 * with eighteen. Each topic stops at enough, and a run that finds
 * every topic full does nothing at all.
 *
 * The key is an environment variable rather than a stored network
 * secret because Unsplash authenticates with "Authorization: Client-ID
 * <key>", and the secure form this session has cannot store that
 * prefix. One variable in hPanel does the job and the key never
 * appears in a message or in the repository.
 */

/** Left well under fifty an hour, so nothing else sharing the key starves. */
const REQUESTS_PER_RUN = 6;

/** Unsplash returns up to thirty per page. */
const PER_SEARCH = 30;

export type StockRun = {
  asked: number;
  found: number;
  kept: number;
  /** Topics that were already full, so nothing was asked for them. */
  skipped: string[];
  problem: string;
};

type UnsplashPhoto = {
  id?: string;
  width?: number;
  height?: number;
  color?: string;
  description?: string | null;
  alt_description?: string | null;
  urls?: { regular?: string; small?: string };
  links?: { download_location?: string };
  user?: { name?: string; links?: { html?: string } };
};

/**
 * Whether a photograph is worth keeping.
 *
 * The cupboard is for making a thin page look finished, so the bar is
 * about shape and usefulness rather than taste. Portraits are refused
 * because every place one of these can go is a wide band. Very small
 * files are refused because they go behind a full-width section and
 * will look soft.
 */
function worthKeeping(photo: UnsplashPhoto): boolean {
  const w = Number(photo.width) || 0;
  const h = Number(photo.height) || 0;
  if (!photo.id || !photo.urls?.regular) return false;
  if (w < 1200) return false;
  if (w < h) return false;
  // Nothing very long and thin: a 4:1 panorama cropped into a section
  // band is a strip of sky.
  if (w / h > 2.4) return false;
  return Boolean(photo.user?.name && photo.user?.links?.html && photo.links?.download_location);
}

function tidy(photo: UnsplashPhoto): Omit<StockPhoto, "id" | "topic"> {
  return {
    photoId: String(photo.id),
    url: String(photo.urls?.regular ?? ""),
    thumb: String(photo.urls?.small ?? photo.urls?.regular ?? ""),
    width: Number(photo.width) || 0,
    height: Number(photo.height) || 0,
    colour: String(photo.color ?? ""),
    describes: String(photo.description ?? photo.alt_description ?? "").trim(),
    photographer: String(photo.user?.name ?? ""),
    photographerUrl: String(photo.user?.links?.html ?? ""),
    downloadUrl: String(photo.links?.download_location ?? ""),
  };
}

/**
 * One top-up run.
 *
 * Works through the topics that are short, asks for one search each
 * until the request budget for this run is gone, and stops. A topic
 * that is already full is skipped without a request, which is what
 * makes a run cost nothing once the cupboard is stocked.
 */
export async function topUpStock(): Promise<StockRun> {
  const run: StockRun = { asked: 0, found: 0, kept: 0, skipped: [], problem: "" };

  const key = process.env.UNSPLASH_KEY;
  if (!key) {
    run.problem = "UNSPLASH_KEY is not set, so nothing was fetched";
    return run;
  }

  const have = await stockCounts();

  // Emptiest first, so a brand new cupboard fills evenly rather than
  // putting eighteen restaurants in before it looks at a barber.
  const order = Object.keys(TOPICS).sort((a, b) => (have[a] ?? 0) - (have[b] ?? 0));

  for (const topic of order) {
    if (run.asked >= REQUESTS_PER_RUN) break;
    if ((have[topic] ?? 0) >= ENOUGH_PER_TOPIC) {
      run.skipped.push(topic);
      continue;
    }

    const searches = TOPICS[topic];
    const query = searches[Math.floor(Math.random() * searches.length)];

    try {
      const url = new URL("https://api.unsplash.com/search/photos");
      url.searchParams.set("query", query);
      url.searchParams.set("per_page", String(PER_SEARCH));
      url.searchParams.set("orientation", "landscape");
      // Their safety filter, on. These go on pages we send to
      // strangers with their own business name at the top.
      url.searchParams.set("content_filter", "high");

      const res = await fetch(url, {
        headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" },
        signal: AbortSignal.timeout(12000),
      });
      run.asked += 1;

      if (res.status === 403) {
        // Their rate limit. Stop the whole run rather than spending
        // the rest of the budget on refusals.
        run.problem = "Unsplash refused: the hourly limit is used up";
        break;
      }
      if (!res.ok) {
        run.problem = `Unsplash answered ${res.status}`;
        continue;
      }

      const body = (await res.json()) as { results?: UnsplashPhoto[] };
      const results = Array.isArray(body.results) ? body.results : [];
      run.found += results.length;
      run.kept += await keepPhotos(topic, results.filter(worthKeeping).map(tidy));
    } catch (err) {
      run.asked += 1;
      run.problem = `Could not reach Unsplash: ${String(err).slice(0, 80)}`;
    }
  }

  return run;
}
