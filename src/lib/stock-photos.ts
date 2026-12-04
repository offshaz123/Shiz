import { withDb } from "./db";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

/**
 * A cupboard of stock photographs, collected slowly and kept.
 *
 * Why this exists: a rebuilt preview for a business with two usable
 * photographs on its website looks thin however well it is laid out,
 * and thin is the one thing these pages cannot afford — the whole
 * point is that the prospect opens it and wants it. Walid asked for a
 * supply of good pictures to fill the gaps.
 *
 * Why it is a cupboard rather than a live call: Unsplash allows fifty
 * requests an hour on a demo key. Fetching while somebody is looking
 * at a page would mean the page waiting on a third party, and the
 * fiftieth visitor in an hour seeing nothing. So a job tops the
 * cupboard up a little at a time and the pages read from the database,
 * which is instant and works when Unsplash is down.
 *
 * Two obligations that are not optional, both from Unsplash's API
 * terms, and both implemented here rather than left as a note:
 *
 *  - Every photograph shown must credit the photographer by name, with
 *    a link to their Unsplash profile, and a link to Unsplash. The
 *    photographer's name and username are stored with the photo for
 *    exactly this reason, and a photo that arrives without them is not
 *    stored at all — a picture we cannot credit is a picture we cannot
 *    legally use.
 *  - When a photograph is actually used, their download endpoint has
 *    to be pinged. It is how photographers see that their work is
 *    being used. See `creditDownload`.
 *
 * And one rule of our own. These never go in a preview's gallery or
 * its "our work" section. Those say "your own photographs", and
 * quietly mixing in a stock picture of somebody else's kitchen would
 * make a liar of the page. Stock is for backgrounds and section
 * texture, where it reads as design rather than as a claim.
 */

export type StockPhoto = {
  id: number;
  /** Unsplash's own id, so the same photo is never stored twice. */
  photoId: string;
  /** The image itself, at a sensible width. */
  url: string;
  /** A small version, for picking one without loading the big file. */
  thumb: string;
  width: number;
  height: number;
  /** The average colour, so a page can show something while it loads. */
  colour: string;
  /** What is in it, in Unsplash's words. Used to match a photo to a trade. */
  describes: string;
  /** Which of our searches found it: "restaurant", "barber" and so on. */
  topic: string;
  photographer: string;
  photographerUrl: string;
  /** Pinged when the photo is used, as Unsplash's terms require. */
  downloadUrl: string;
};

interface Row extends RowDataPacket {
  id: number;
  photo_id: string;
  url: string;
  thumb: string;
  width: number;
  height: number;
  colour: string;
  describes: string;
  topic: string;
  photographer: string;
  photographer_url: string;
  download_url: string;
}

function toPhoto(row: Row): StockPhoto {
  return {
    id: row.id,
    photoId: row.photo_id,
    url: row.url,
    thumb: row.thumb,
    width: row.width,
    height: row.height,
    colour: row.colour,
    describes: row.describes,
    topic: row.topic,
    photographer: row.photographer,
    photographerUrl: row.photographer_url,
    downloadUrl: row.download_url,
  };
}

/**
 * The trades we actually write to, and what to search for each.
 *
 * Taken from the industries the prospect list is built from rather
 * than invented, so the cupboard fills up with pictures for the
 * businesses we really send previews to. Two or three searches each,
 * because one search returns one look and a page built from it is
 * obviously built from it.
 */
export const TOPICS: Record<string, string[]> = {
  restaurant: ["restaurant interior", "chef plating food", "coffee shop counter"],
  barber: ["barber shop interior", "haircut salon chair"],
  beauty: ["beauty salon interior", "nail treatment close up"],
  garage: ["car workshop mechanic", "car detailing shine"],
  trades: ["plumber working", "electrician tools", "builder site"],
  gym: ["gym interior weights", "personal trainer session"],
  clinic: ["clinic reception calm", "physiotherapy treatment"],
  retail: ["boutique shop interior", "shop window display"],
  property: ["modern house exterior", "estate agent handing keys"],
  professional: ["office meeting modern", "accountant desk paperwork"],
};

/** How many photos the cupboard holds for one topic before it stops. */
export const ENOUGH_PER_TOPIC = 18;

/**
 * Photos for a topic, best first.
 *
 * Landscape only by default, because every place one of these can go
 * on a rebuilt page is a wide band, and a portrait photograph cropped
 * to a wide band is a photograph of somebody's chin.
 */
export async function photosFor(topic: string, want = 6): Promise<StockPhoto[]> {
  const rows = await withDb(async (db) => {
    const [found] = await db.query<Row[]>(
      `SELECT * FROM stock_photos
        WHERE topic = ? AND width >= height
        ORDER BY used_count ASC, id DESC
        LIMIT ?`,
      [topic, Math.max(1, Math.min(want, 24))],
    );
    return found;
  });
  return (rows ?? []).map(toPhoto);
}

/** What the cupboard holds, for the admin page and the top-up job. */
export async function stockCounts(): Promise<Record<string, number>> {
  const rows = await withDb(async (db) => {
    const [found] = await db.query<(RowDataPacket & { topic: string; n: number })[]>(
      `SELECT topic, COUNT(*) AS n FROM stock_photos GROUP BY topic`,
    );
    return found;
  });
  const out: Record<string, number> = {};
  for (const topic of Object.keys(TOPICS)) out[topic] = 0;
  for (const row of rows ?? []) out[row.topic] = Number(row.n);
  return out;
}

/**
 * Stores a batch, ignoring any we already have.
 *
 * Returns how many were new. A photo missing its photographer or its
 * download link is dropped rather than stored, because both are
 * required to use it and a row we cannot use is worse than no row —
 * it would sit there looking available.
 */
export async function keepPhotos(
  topic: string,
  photos: Omit<StockPhoto, "id" | "topic">[],
): Promise<number> {
  if (photos.length === 0) return 0;
  const kept = await withDb(async (db) => {
    let added = 0;
    for (const photo of photos) {
      if (!photo.photographer || !photo.photographerUrl || !photo.downloadUrl) continue;
      const [res] = await db.execute<ResultSetHeader>(
        `INSERT IGNORE INTO stock_photos
           (photo_id, url, thumb, width, height, colour, describes, topic,
            photographer, photographer_url, download_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          photo.photoId,
          photo.url.slice(0, 500),
          photo.thumb.slice(0, 500),
          photo.width,
          photo.height,
          photo.colour.slice(0, 16),
          photo.describes.slice(0, 200),
          topic,
          photo.photographer.slice(0, 120),
          photo.photographerUrl.slice(0, 300),
          photo.downloadUrl.slice(0, 500),
        ],
      );
      if (res.affectedRows > 0) added += 1;
    }
    return added;
  });
  return kept ?? 0;
}

/**
 * Marks a photo as used, and tells Unsplash.
 *
 * The ping is required by their terms — it is how a photographer sees
 * their work is being used, and it is the thing most people skip. It
 * is deliberately allowed to fail quietly: a rebuilt page must not
 * break because Unsplash is slow, and the count is still ours.
 */
export async function creditDownload(photo: StockPhoto): Promise<void> {
  await withDb(async (db) => {
    await db.execute(`UPDATE stock_photos SET used_count = used_count + 1 WHERE id = ?`, [
      photo.id,
    ]);
    return true;
  });

  const key = process.env.UNSPLASH_KEY;
  if (!key || !photo.downloadUrl) return;
  try {
    await fetch(photo.downloadUrl, {
      headers: { Authorization: `Client-ID ${key}` },
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Their obligation is to be told, not for us to retry forever.
  }
}
