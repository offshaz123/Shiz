import type { RowDataPacket, ResultSetHeader } from "mysql2";
import { siteConfig } from "./site-config";
import { withDb } from "./db";
import { prospectUnsubscribeUrl } from "./unsubscribe-url";
import { DEFAULT_REGION, isRegion, type Region } from "./regions";
import type { GoogleBusiness } from "./google-business";
import {
  isStatus as isValidStatus,
  type Prospect,
  type ProspectStatus,
  type ProspectFinding,
  NOT_WRITTEN_UP,
  type CallOutcome,
  type ProspectCall,
} from "./prospect-types";
import { MAX_DELIVERY_FAILURES, OUR_SIDE_FAILURE, SENDING_DISABLED } from "./mail-limits";

/**
 * The call list.
 *
 * A search on its own is a list you lose the moment you close the tab, and
 * the second search gives you the same names with no memory of which ones
 * already said no. So everything found is kept, keyed on Google's place ID,
 * and what you write on a row — the status, the notes, when you rang — is
 * yours and survives every later search of the same area.
 */

// The statuses and the row shape live in prospect-types.ts, which imports
// nothing — the call-list UI needs them in the browser and must not drag the
// MySQL driver in with them.
export { STATUSES, isStatus } from "./prospect-types";
export type { Prospect, ProspectStatus, ProspectFinding } from "./prospect-types";

interface ProspectRow extends RowDataPacket {
  id: number;
  place_id: string;
  name: string;
  phone: string | null;
  email: string | null;
  email_dead_at?: string | null;
  email_dead_reason?: string | null;
  phone_dead_at?: string | null;
  phone_dead_reason?: string | null;
  website: string | null;
  address: string | null;
  category: string | null;
  maps_uri: string | null;
  reviews: number;
  rating: string | number | null;
  site_score: string | number | null;
  site_findings: string | null;
  scanned_at: string | null;
  status: string;
  notes: string | null;
  called_at: string | null;
  callback_at: string | null;
  last_call_outcome?: string | null;
  last_call_at?: string | null;
  emailed_at: string | null;
  deleted_at: string | null;
  email_count?: number | null;
  preview_token?: string | null;
  preview_slug?: string | null;
  preview_sent?: string | null;
  preview_expires?: string | null;
  preview_opens?: number | null;
  preview_last_open?: string | null;
  listing_checked_at: string | null;
  sequence_started_at: string | null;
  sequence_stopped_at: string | null;
  sequence_stop_reason: string | null;
  replied_at: string | null;
  unsubscribed_at: string | null;
  found_for: string | null;
  industry: string | null;
  region: string | null;
  town: string | null;
}

interface SentEmailRow extends RowDataPacket {
  subject: string;
  body: string;
  step: number | null;
  status: string;
  sent_by: string | null;
  sent_at: string;
}

/** Stored as JSON and only ever read back whole. Bad JSON means no findings,
 *  never a crash: a malformed column must not take the call list down. */
function parseFindings(raw: string | null): ProspectFinding[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((f): f is ProspectFinding =>
        typeof f === "object" && f !== null && typeof (f as ProspectFinding).label === "string")
      .map((f) => ({ label: String(f.label), why: String(f.why ?? "") }));
  } catch {
    return [];
  }
}

function toProspect(row: ProspectRow): Prospect {
  return {
    id: row.id,
    placeId: row.place_id,
    name: row.name,
    phone: row.phone ?? "",
    email: row.email ?? "",
    emailDeadAt: row.email_dead_at ?? null,
    emailDeadReason: row.email_dead_reason ?? "",
    phoneDeadAt: row.phone_dead_at ?? null,
    phoneDeadReason: row.phone_dead_reason ?? "",
    website: row.website ?? "",
    address: row.address ?? "",
    category: row.category ?? "",
    mapsUri: row.maps_uri ?? "",
    reviews: Number(row.reviews),
    rating: row.rating === null ? null : Number(row.rating),
    siteScore: row.site_score === null ? null : Number(row.site_score),
    findings: parseFindings(row.site_findings),
    scannedAt: row.scanned_at ? String(row.scanned_at) : null,
    status: isValidStatus(row.status) ? row.status : "new",
    notes: row.notes ?? "",
    calledAt: row.called_at ? String(row.called_at) : null,
    callbackAt: row.callback_at ? String(row.callback_at) : null,
    lastCall: row.last_call_outcome
      ? { outcome: String(row.last_call_outcome), at: String(row.last_call_at ?? "") }
      : null,
    emailedAt: row.emailed_at ? String(row.emailed_at) : null,
    preview:
      row.preview_token && row.preview_slug
        ? {
            url: `${siteConfig.url}/preview/${row.preview_slug}-${row.preview_token}`,
            sentAt: String(row.preview_sent ?? ""),
            expiresAt: String(row.preview_expires ?? ""),
            opens: Number(row.preview_opens ?? 0),
            lastOpenedAt: row.preview_last_open ? String(row.preview_last_open) : null,
          }
        : null,
    deletedAt: row.deleted_at ? String(row.deleted_at) : null,
    sequenceStartedAt: row.sequence_started_at ? String(row.sequence_started_at) : null,
    sequenceStoppedAt: row.sequence_stopped_at ? String(row.sequence_stopped_at) : null,
    sequenceStopReason: row.sequence_stop_reason ?? "",
    repliedAt: row.replied_at ? String(row.replied_at) : null,
    unsubscribedAt: row.unsubscribed_at ? String(row.unsubscribed_at) : null,
    unsubscribeUrl: prospectUnsubscribeUrl(row.id),
    emailCount: Number(row.email_count ?? 0),
    foundFor: row.found_for ?? "",
    region: isRegion(row.region) ? row.region : DEFAULT_REGION,
    industry: row.industry ?? "",
    town: row.town ?? "",
  };
}

/**
 * Files away everything a search found.
 *
 * On a repeat sighting the listing figures are refreshed — review counts
 * move, that is rather the point — but status, notes and called_at are left
 * alone. Nothing a search returns should ever be able to wipe out the fact
 * that somebody already said no.
 */
/**
 * How much unworked list is already sitting there.
 *
 * Counts the businesses nobody has done anything with: not written to,
 * not rung, not deleted, not already a customer and not one who has said
 * no. That is the pile a sales assistant would actually be working
 * through, and it is the number the daily search should be deciding
 * against — searching while two hundred of these are waiting is paying
 * Google to make a queue longer.
 */
export async function countUnworked(region?: Region): Promise<number | null> {
  return withDb(async (db) => {
    const [[row]] = await db.query<(RowDataPacket & { n: number })[]>(
      `SELECT COUNT(*) AS n
         FROM prospects p
        WHERE p.deleted_at IS NULL
          ${region ? "AND p.region = ?" : ""}
          AND p.status IN ('new', 'no-answer')
          AND p.called_at IS NULL
          AND p.unsubscribed_at IS NULL
          AND NOT EXISTS (
            SELECT 1 FROM prospect_emails e WHERE e.prospect_id = p.id
          )`,
      region ? [region] : [],
    );
    return Number(row?.n ?? 0);
  });
}

export async function saveProspects(
  businesses: GoogleBusiness[],
  foundFor: string,
  industry: string,
  town = "",
  region: Region = DEFAULT_REGION,
): Promise<void> {
  const rows = businesses.filter((b) => b.id);
  if (rows.length === 0) return;

  await withDb(async (db) => {
    for (const b of rows) {
      await db.execute(
        `INSERT INTO prospects
           (place_id, name, phone, website, address, category, maps_uri, reviews, rating, found_for, industry, town, region)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           name = VALUES(name),
           phone = VALUES(phone),
           website = VALUES(website),
           address = VALUES(address),
           category = VALUES(category),
           maps_uri = VALUES(maps_uri),
           reviews = VALUES(reviews),
           rating = VALUES(rating),
           -- Keeps whichever industry it was first filed under rather than
           -- blanking it when the same firm turns up in a plain text search.
           industry = COALESCE(NULLIF(VALUES(industry), ''), industry),
           -- Same for the town: a business found again by a search with no
           -- town box filled in keeps the area it was first filed under.
           town = COALESCE(NULLIF(VALUES(town), ''), town),
           -- Never moved by a later search. A business is in one country,
           -- and a plain text search with no region set must not reassign
           -- one that was found properly.
           region = region`,
        [
          b.id,
          b.name.slice(0, 200),
          b.phone.slice(0, 60) || null,
          b.websiteUri.slice(0, 255) || null,
          b.address.slice(0, 255) || null,
          b.category.slice(0, 120) || null,
          b.mapsUri.slice(0, 500) || null,
          b.reviews,
          b.rating,
          foundFor.slice(0, 160),
          industry.slice(0, 40),
          town.slice(0, 80),
          region,
        ],
      );
    }
  }).catch(() => null);
}

/**
 * Contacted or not, which is the first question the call list has to answer.
 *
 * Deliberately not the same thing as the status. A status is a judgement
 * somebody typed — interested, no answer — and it stays "new" on a business
 * that has had an email sent to it and not replied yet. "Have we approached
 * these people" is a fact, and it is the one that decides whether a row
 * belongs on the list of people still to approach.
 */
export type ContactFilter = "all" | "not-contacted" | "contacted" | "previews";

/** Approached at all: emailed from the admin page, or given a status that
 *  stamped called_at. */
const CONTACTED_SQL = "(emailed_at IS NOT NULL OR called_at IS NOT NULL)";

export type ProspectFilters = {
  /** Which country's list. Left out means both, which is what the owner's
   *  overview wants and what no other caller should ask for. */
  region?: Region;
  maxReviews?: number;
  minRating?: number;
  /** "deleted" is the folder, not a status a prospect can be set to. */
  status?: ProspectStatus | "all" | "to-call" | "deleted";
  contact?: ContactFilter;
  industry?: string;
  /** One town, exactly as it is stored. Empty means every town. */
  town?: string;
  /** "worst-site" puts the most broken websites first, which is the order
   *  you want to ring in: the worse the site, the more there is to say. */
  sort?: "default" | "worst-site";
  limit?: number;
};

/**
 * The filters, as SQL, shared by the list and the counts above it so the two
 * can never disagree about what they are describing.
 */
function whereFor(filters: ProspectFilters): { where: string[]; params: (string | number)[] } {
  const { region, maxReviews, minRating, status = "all", contact = "all", industry, town } = filters;
  const where: string[] = [];
  const params: (string | number)[] = [];

  // The deleted folder. Everything hides what has been deleted except the
  // folder itself, which shows nothing else — so a row is always in exactly
  // one of the two places and can never quietly appear in both.
  where.push(status === "deleted" ? "deleted_at IS NOT NULL" : "deleted_at IS NULL");

  if (typeof maxReviews === "number") {
    where.push("reviews <= ?");
    params.push(maxReviews);
  }
  if (typeof minRating === "number" && minRating > 0) {
    // A business with no rating at all has no reviews yet, which is a better
    // prospect than a mediocre one — so it is kept, not filtered out for
    // failing a test it cannot take.
    where.push("(rating IS NULL OR rating >= ?)");
    params.push(minRating);
  }
  // First, because it is the one filter that is about which business this
  // is rather than about what state it is in: a UK list that quietly
  // included American businesses would be wrong in a way nothing else here
  // is.
  if (region) {
    where.push("region = ?");
    params.push(region);
  }
  if (industry) {
    where.push("industry = ?");
    params.push(industry);
  }
  if (town) {
    where.push("town = ?");
    params.push(town);
  }
  if (status === "to-call") {
    where.push("status IN ('new', 'no-answer')");
    // A number somebody has already rung and found dead is not a
    // business to contact, it is a business with no way in. It stays on
    // the list under Everyone, labelled, rather than being hidden: the
    // row is still worth having the day somebody finds a new number.
    where.push("phone_dead_at IS NULL");
  } else if (status !== "all" && status !== "deleted") {
    where.push("status = ?");
    params.push(status);
  }
  if (contact === "not-contacted") where.push(`NOT ${CONTACTED_SQL}`);
  else if (contact === "contacted") where.push(CONTACTED_SQL);
  // Its own list, because it is its own conversation. These are the
  // businesses that have been sent a page built out of their own site,
  // and the ones who opened it are the best calls anybody will make
  // that day. Buried in Contacted among hundreds, nobody finds them.
  else if (contact === "previews") {
    where.push("EXISTS (SELECT 1 FROM prospect_previews v WHERE v.prospect_id = p.id)");
  }

  return { where, params };
}

/**
 * How many are waiting to be approached and how many already have been, under
 * whatever filters are set — the contact one excepted, since those two
 * numbers are the thing being chosen between.
 */
export async function countByContact(
  filters: ProspectFilters = {},
): Promise<{ notContacted: number; contacted: number } | null> {
  const { where, params } = whereFor({ ...filters, contact: "all" });
  return withDb(async (db) => {
    const [rows] = await db.query<(RowDataPacket & { contacted: number; total: number })[]>(
      `SELECT SUM(${CONTACTED_SQL}) AS contacted, COUNT(*) AS total
         FROM prospects p
        ${where.length ? `WHERE ${where.join(" AND ")}` : ""}`,
      params,
    );
    const contacted = Number(rows[0]?.contacted ?? 0);
    const total = Number(rows[0]?.total ?? 0);
    return { notContacted: total - contacted, contacted };
  });
}

export async function listProspects(filters: ProspectFilters = {}): Promise<Prospect[] | null> {
  const { sort = "default", limit = 200 } = filters;
  const { where, params } = whereFor(filters);

  return withDb(async (db) => {
    const [rows] = await db.query<ProspectRow[]>(
      `SELECT p.*,
              (SELECT COUNT(*) FROM prospect_emails e
                WHERE e.prospect_id = p.id AND e.status = 'sent') AS email_count,
              (SELECT c.outcome FROM prospect_calls c
                WHERE c.prospect_id = p.id ORDER BY c.called_at DESC LIMIT 1) AS last_call_outcome,
              (SELECT DATE_FORMAT(c.called_at, '%Y-%m-%d') FROM prospect_calls c
                WHERE c.prospect_id = p.id ORDER BY c.called_at DESC LIMIT 1) AS last_call_at,
              v.token AS preview_token, v.slug AS preview_slug,
              v.created_at AS preview_sent, v.expires_at AS preview_expires,
              v.opens AS preview_opens, v.last_opened_at AS preview_last_open
         FROM prospects p
         -- The newest page built for them, when there is one. A left join
         -- on one row rather than six subselects down a list of hundreds.
         LEFT JOIN prospect_previews v
           ON v.id = (SELECT MAX(v2.id) FROM prospect_previews v2 WHERE v2.prospect_id = p.id)
       ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
       ORDER BY ${
         sort === "worst-site"
           ? // Unscanned last: a row with no score is not evidence of a good
             // site, just of one we have not looked at yet.
             "site_score IS NULL ASC, site_score ASC, reviews ASC"
           : // On the contacted list the useful order is what happened last,
             // not who is most worth ringing.
             "emailed_at IS NULL ASC, emailed_at DESC, FIELD(status, 'interested', 'new', 'no-answer', 'called', 'customer', 'not-interested'), reviews ASC"
       }
       LIMIT ?`,
      [...params, limit],
    );
    return rows.map(toProspect);
  });
}

/** What the admin writes on a row after ringing. */
export async function updateProspect(
  id: number,
  changes: { status?: ProspectStatus; notes?: string; siteScore?: number; email?: string },
): Promise<boolean> {
  const sets: string[] = [];
  const params: (string | number | null)[] = [];

  if (changes.status) {
    sets.push("status = ?");
    params.push(changes.status);
    // Anything other than "not yet touched" means it has been rung.
    if (changes.status !== "new") sets.push("called_at = COALESCE(called_at, NOW())");
  }
  if (changes.notes !== undefined) {
    sets.push("notes = ?");
    params.push(changes.notes.slice(0, 4000) || null);
  }
  if (typeof changes.siteScore === "number") {
    sets.push("site_score = ?");
    params.push(changes.siteScore);
  }
  // Typed in by hand, when the scanner could not find one or found the wrong
  // one. It wins over anything a later scan turns up, which is what the
  // NULLIF/COALESCE in saveProspectScan is there to guarantee.
  if (changes.email !== undefined) {
    sets.push("email = ?");
    params.push(changes.email.trim().slice(0, 200) || null);
  }
  if (sets.length === 0) return false;

  const result = await withDb(async (db) => {
    const [res] = await db.execute<ResultSetHeader>(
      `UPDATE prospects SET ${sets.join(", ")} WHERE id = ?`,
      [...params, id],
    );
    return res.affectedRows > 0;
  });

  return result ?? false;
}

/** Prospects with a website that has never been scanned. The batch scanner
 *  works through these, oldest first, so a long list drains predictably. */
export async function listUnscanned(limit = 10): Promise<Prospect[] | null> {
  return withDb(async (db) => {
    const [rows] = await db.query<ProspectRow[]>(
      `SELECT * FROM prospects
       WHERE scanned_at IS NULL
         AND website IS NOT NULL AND website <> ''
       ORDER BY id ASC
       LIMIT ?`,
      [limit],
    );
    return rows.map(toProspect);
  });
}

/**
 * Records a scan. `scanned_at` is set either way, including when the scan
 * found nothing readable — otherwise a dead domain would be retried on every
 * run forever, and a prospect with no working site is one worth ringing, not
 * one worth hiding.
 */
export async function saveProspectScan(
  id: number,
  scan: { score: number; findings: ProspectFinding[]; email?: string } | null,
): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      // Keeps anything already there: a corrected address typed in by hand
      // must not be overwritten by a rescan of the page. NULLIF as well as
      // COALESCE, because an empty string is not an address — without it a
      // row that once stored "" would refuse every address found afterwards
      // and look, from the page, exactly like a scan that found nothing.
      `UPDATE prospects
         SET site_score = ?,
             site_findings = ?,
             email = COALESCE(NULLIF(email, ''), ?),
             scanned_at = NOW()
       WHERE id = ?`,
      [
        scan ? scan.score : null,
        scan && scan.findings.length ? JSON.stringify(scan.findings).slice(0, 4000) : null,
        scan?.email ? scan.email.slice(0, 200) : null,
        id,
      ],
    );
  }).catch(() => null);
}

/** One prospect by id, for the parts of the admin that act on a single row
 *  rather than a list. Null when there is no database or no such row. */
export async function getProspect(id: number): Promise<Prospect | null> {
  const found = await withDb(async (db) => {
    const [rows] = await db.query<ProspectRow[]>("SELECT * FROM prospects WHERE id = ? LIMIT 1", [
      id,
    ]);
    return rows[0] ? toProspect(rows[0]) : null;
  });
  return found ?? null;
}

/**
 * Files away an outreach email, sent or failed, and stamps the prospect.
 *
 * The body is kept in full. The server is the only thing that holds a copy —
 * nothing lands in a Sent folder when the server does the sending — so if
 * this row is not written, the record of what was said exists nowhere.
 */
export async function recordProspectEmail(
  id: number,
  email: {
    recipient: string;
    subject: string;
    body: string;
    step: number;
    /** "deferred" is a failure that was ours — our login, our connection —
     *  recorded so it is visible, but never counted against the business.
     *  See deliveryVerdict in mail-limits.ts. */
    status: "sent" | "failed" | "deferred";
    /** The scheduler, or a person pressing send. */
    sentBy: "auto" | "hand";
    /** The mailbox it left from. Recorded per message rather than read
     *  back from configuration, because configuration changes and a sent
     *  email does not. */
    sentFrom?: string;
    error?: string;
  },
): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      `INSERT INTO prospect_emails
         (prospect_id, recipient, sent_from, subject, body, step, status, sent_by, error)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        email.recipient.slice(0, 200),
        email.sentFrom?.slice(0, 200) ?? null,
        email.subject.slice(0, 255),
        email.body,
        email.step,
        email.status,
        email.sentBy,
        email.error ? email.error.slice(0, 500) : null,
      ],
    );
    // Only a send that actually worked counts as having written to them — and
    // the first one is what starts the clock on the two that follow by
    // themselves. COALESCE so re-sending a first email never moves the start
    // date and quietly runs the sequence again.
    if (email.status === "sent") {
      await db.execute(
        email.step === 1
          ? `UPDATE prospects
                SET emailed_at = NOW(),
                    sequence_started_at = COALESCE(sequence_started_at, NOW())
              WHERE id = ?`
          : "UPDATE prospects SET emailed_at = NOW() WHERE id = ?",
        [id],
      );
    }
  }).catch(() => null);
}


/**
 * True when a business has failed delivery too often to keep trying.
 *
 * SQL rather than a flag, so it takes effect on the existing backlog the
 * moment it is deployed, with no migration and not one extra send. Every
 * business already stuck in the retry loop drops out of both queues on the
 * next run.
 *
 * Counts only recipient-side failures. Rows written before failures were
 * classified are all marked 'failed', including any from a time our own
 * login or connection was broken, so those are discounted by matching the
 * error text against the same OUR_SIDE_FAILURE pattern the code uses. A
 * past outage on our side therefore cannot retire anybody.
 *
 * Takes the table alias, and contributes two parameters in this order:
 * OUR_SIDE_FAILURE, MAX_DELIVERY_FAILURES.
 */
function failedTooOften(alias: string): string {
  return `(SELECT COUNT(*) FROM prospect_emails f
            WHERE f.prospect_id = ${alias}.id
              AND f.status = 'failed'
              AND (f.error IS NULL OR f.error NOT REGEXP ?)) >= ?`;
}
const FAILED_TOO_OFTEN_PARAMS = [OUR_SIDE_FAILURE, MAX_DELIVERY_FAILURES] as const;

/** Recipient-side delivery failures for one business. */
export async function countDeliveryFailures(prospectId: number): Promise<number> {
  const n = await withDb(async (db) => {
    const [[row]] = await db.query<(RowDataPacket & { n: number })[]>(
      `SELECT COUNT(*) AS n FROM prospect_emails f
        WHERE f.prospect_id = ? AND f.status = 'failed'
          AND (f.error IS NULL OR f.error NOT REGEXP ?)`,
      [prospectId, OUR_SIDE_FAILURE],
    );
    return Number(row?.n ?? 0);
  });
  return n ?? 0;
}

/**
 * Prospects owed the next email in the sequence.
 *
 * Only rows whose first email was sent by hand are in here at all, and a row
 * leaves the moment any of these is true: the sequence was stopped, they
 * replied, they unsubscribed, or they were marked interested, not interested
 * or a customer — at which point a scripted follow-up is the wrong thing to
 * send whichever way it went.
 */
export type SequenceDue = { prospect: Prospect; lastStep: number; hoursSinceStart: number };

interface DueRow extends ProspectRow {
  last_step: number | null;
  hours_since_start: number | null;
}

export async function listSequenceDue(limit = 20): Promise<SequenceDue[] | null> {
  return withDb(async (db) => {
    const [rows] = await db.query<DueRow[]>(
      `SELECT p.*,
              MAX(e.step) AS last_step,
              TIMESTAMPDIFF(HOUR, p.sequence_started_at, NOW()) AS hours_since_start
         FROM prospects p
         LEFT JOIN prospect_emails e
           ON e.prospect_id = p.id AND e.status = 'sent'
        WHERE p.sequence_started_at IS NOT NULL
          AND p.sequence_stopped_at IS NULL
          AND p.replied_at IS NULL
          AND p.unsubscribed_at IS NULL
          AND p.email IS NOT NULL AND p.email <> ''
          AND p.email_dead_at IS NULL
          AND p.status NOT IN ('interested', 'not-interested', 'customer')
          AND NOT ${failedTooOften("p")}
        GROUP BY p.id
       HAVING last_step IS NOT NULL AND last_step < 3
        ORDER BY p.sequence_started_at ASC
        LIMIT ?`,
      [...FAILED_TOO_OFTEN_PARAMS, limit],
    );
    return rows.map((row) => ({
      prospect: toProspect(row),
      lastStep: Number(row.last_step ?? 1),
      hoursSinceStart: Number(row.hours_since_start ?? 0),
    }));
  });
}

/**
 * Prospects the first email can be sent to automatically.
 *
 * Until now nothing automatic ever wrote to a business a person had not
 * written to first: step 1 was Walid pressing send, one row at a time. He has
 * asked for that step to send itself, so this is the query that decides who
 * it may write to, and it is deliberately the strictest one in this file.
 *
 * The conditions that are about not being a nuisance:
 *
 *  - Never written to before (sequence_started_at IS NULL), so this can
 *    never re-open a finished conversation.
 *  - Not unsubscribed, not already replied, not in the deleted folder, and
 *    not marked interested, not interested or a customer — at which point a
 *    cold opener is the wrong thing to send whichever way it went.
 *  - Nobody has stopped the sequence on them by hand. That is set when
 *    somebody presses stop on the row, and when an email is sent after a
 *    phone call — in both cases a person has decided what happens next with
 *    this business, and a cold opener arriving afterwards makes a liar of
 *    them. It was missing, so both of those could be followed by an
 *    automatic "I had a look at your website" the next morning.
 *
 * And the one that is about the email being true. The first email opens "I
 * had a look at the <name> website, and these things are costing you
 * enquiries", then lists them. Sent to an unscanned row that sentence is a
 * claim nobody checked, and the fallback wording is vague enough to be
 * worthless anyway. So: scanned, and with findings to show. A row with no
 * findings is not a prospect this should write to, it is a row that needs
 * scanning first.
 *
 * Oldest first, so a backlog is worked through in the order it was found
 * rather than the newest arrivals jumping the queue forever.
 */
export async function listNeverContacted(
  limit = 10,
  region?: Region,
): Promise<Prospect[] | null> {
  return withDb(async (db) => {
    const [rows] = await db.query<ProspectRow[]>(
      `SELECT * FROM prospects
        WHERE sequence_started_at IS NULL
          ${region ? "AND region = ?" : ""}
          AND sequence_stopped_at IS NULL
          AND deleted_at IS NULL
          AND replied_at IS NULL
          AND unsubscribed_at IS NULL
          AND email IS NOT NULL AND email <> ''
          AND email_dead_at IS NULL
          AND scanned_at IS NOT NULL
          AND site_findings IS NOT NULL AND site_findings <> ''
          AND status NOT IN ('interested', 'not-interested', 'customer')
          AND NOT ${failedTooOften("prospects")}
        ORDER BY created_at ASC
        LIMIT ?`,
      region
        ? [region, ...FAILED_TOO_OFTEN_PARAMS, limit]
        : [...FAILED_TOO_OFTEN_PARAMS, limit],
    );
    return rows.map(toProspect);
  });
}

/**
 * How many first emails have ever actually gone out.
 *
 * Feeds the warm-up ramp. A domain that has sent a couple of hundred emails
 * in its life and then starts sending fifty cold ones a day looks exactly
 * like a domain that has been compromised, and the mailboxes receiving them
 * treat it accordingly. Counting what has already been sent is the cheapest
 * honest way to know where on that curve we are.
 */
export async function countStepOneSent(): Promise<number | null> {
  return withDb(async (db) => {
    const [[row]] = await db.query<(RowDataPacket & { n: number })[]>(
      `SELECT COUNT(*) AS n FROM prospect_emails WHERE step = 1 AND status = 'sent'`,
    );
    return Number(row?.n ?? 0);
  });
}

/**
 * Claims a business for a first email, so two runs cannot both take it.
 *
 * The scheduler fires every fifteen minutes. A run that takes longer
 * than that — and one reading twenty websites to check their
 * photographs easily can — is still working when the next one starts,
 * and both read the same "never contacted" list before either has
 * stamped anything. Alpha Landscaping was sent two different first
 * emails in the same minute that way.
 *
 * One UPDATE decides it. The WHERE clause carries the condition, so the
 * database does the checking and the claiming in one step and exactly
 * one caller can win. Returns true to the winner and false to everybody
 * else.
 *
 * The stamp is put on before the email rather than after, which is the
 * right way round: a business marked as written to and not written to
 * is a prospect lost, and a business written to twice is a prospect
 * lost plus somebody annoyed. If the send then fails the stamp is taken
 * off again by releaseForFirstEmail.
 */
export async function claimForFirstEmail(id: number): Promise<boolean> {
  const won = await withDb(async (db) => {
    const [result] = await db.execute<ResultSetHeader>(
      `UPDATE prospects
          SET sequence_started_at = NOW()
        WHERE id = ? AND sequence_started_at IS NULL`,
      [id],
    );
    return result.affectedRows === 1;
  });
  return won === true;
}

/** Puts a claimed business back, when the email did not go after all. */
export async function releaseForFirstEmail(id: number): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      `UPDATE prospects
          SET sequence_started_at = NULL
        WHERE id = ?
          AND NOT EXISTS (
            SELECT 1 FROM (SELECT 1) AS x
             WHERE EXISTS (SELECT 1 FROM prospect_emails e
                            WHERE e.prospect_id = ? AND e.status = 'sent')
          )`,
      [id, id],
    );
  });
}

/**
 * First emails sent to one country since a given moment.
 *
 * The moment is that country's own midnight, not ours, which is why it is
 * passed in rather than worked out here: the Pakistan office's day and the
 * American one barely overlap, and a count that reset at midnight here
 * would hand America a second allowance in the middle of its afternoon.
 *
 * Counts what was actually sent, so a handful pressed out by hand eats
 * into the automatic batch rather than earning extra on top of it.
 *
 * Takes a length of time rather than an instant on purpose. sent_at is
 * written by the database's own clock and a JavaScript Date is converted
 * using this process's, so comparing the two is only right while both
 * machines agree about what time it is. A duration is the same number on
 * either clock.
 */
export async function countStepOneSentSince(
  region: Region,
  minutesAgo: number,
): Promise<number | null> {
  return withDb(async (db) => {
    const [[row]] = await db.query<(RowDataPacket & { n: number })[]>(
      `SELECT COUNT(*) AS n
         FROM prospect_emails e
         JOIN prospects p ON p.id = e.prospect_id
        WHERE e.step = 1 AND e.status = 'sent'
          AND p.region = ?
          AND e.sent_at >= DATE_SUB(NOW(), INTERVAL ? MINUTE)`,
      [region, Math.max(0, Math.round(minutesAgo))],
    );
    return Number(row?.n ?? 0);
  });
}

/**
 * The most first emails sent on any one day in the last fortnight, for
 * this country.
 *
 * Used to stop the day's allowance jumping. The mailbox plan went from
 * a hundred messages a day to a thousand in one purchase, which on the
 * arithmetic alone takes the cold sending from twenty-four new
 * businesses a day to three hundred — overnight, from the same address
 * the client work and the enquiry replies go out from, days after that
 * address had a hundred and three messages refused.
 *
 * Mail providers read a jump like that as a compromised account, and
 * the damage lands on the address Walid's customers write to. The
 * busiest recent day is the honest baseline: it recovers the pace
 * quickly if sending has been paused for a week, and it refuses to let
 * one day's figure be a multiple of anything this domain has actually
 * done.
 */
export async function busiestRecentDay(region: Region): Promise<number | null> {
  return withDb(async (db) => {
    const [[row]] = await db.query<(RowDataPacket & { n: number })[]>(
      `SELECT COALESCE(MAX(daily), 0) AS n FROM (
         SELECT COUNT(*) AS daily
           FROM prospect_emails e
           JOIN prospects p ON p.id = e.prospect_id
          WHERE e.step = 1 AND e.status = 'sent'
            AND p.region = ?
            AND e.sent_at >= DATE_SUB(CURDATE(), INTERVAL 14 DAY)
            AND e.sent_at < CURDATE()
          GROUP BY DATE(e.sent_at)
       ) AS days`,
      [region],
    );
    return Number(row?.n ?? 0);
  });
}

/**
 * Why the businesses nobody has written to yet cannot be written to.
 *
 * "Nobody is queued" is not an answer. On the evening this was written
 * there were twenty-nine American businesses in the system, none of
 * them queued, and no way to tell from any screen whether that meant
 * they were all already contacted, all unscanned, or all missing an
 * email address — three problems with three different fixes.
 *
 * One bucket per business, in the order the sending itself checks them,
 * so the counts add up to the total rather than overlapping.
 */
export type QueueBlockers = {
  /** Eligible right now. */
  ready: number;
  /** No address was found on their site or their listing. */
  noEmail: number;
  /** The address bounced, so it is not used again. */
  deadEmail: number;
  /** Failed delivery too many times to keep trying. Until 2026-12-21 these
   *  were counted as "ready" while being retried every run, which made a
   *  stuck queue look healthy. */
  failing: number;
  /** Has a website nobody has read yet. Pipeline: a scan may well turn
   *  this into a business we can write to. */
  notScanned: number;
  /** No website at all. Never scannable, never emailable from a scan,
   *  and counted apart from the rest because it is the one bucket that
   *  will never move on its own — it is a call, not a queue. */
  noWebsite: number;
  /** Scanned, and their site is fine — nothing to open an email with. */
  noFindings: number;
  total: number;
};

export async function countQueueBlockers(region: Region): Promise<QueueBlockers | null> {
  return withDb(async (db) => {
    const [rows] = await db.query<(RowDataPacket & { why: string; n: number })[]>(
      // Scanned first, and this order matters. The email address is
      // found BY the scan — it is read off their website — so an
      // unscanned business always has no address, and asking about the
      // address first labels the entire unscanned backlog "no email".
      // That is what it did: it reported 133 UK businesses with no
      // address when most of them simply had not been looked at yet,
      // which points at the wrong fix entirely.
      `SELECT CASE
                WHEN website IS NULL OR website = '' THEN 'no-website'
                WHEN scanned_at IS NULL THEN 'not-scanned'
                WHEN email IS NULL OR email = '' THEN 'no-email'
                WHEN email_dead_at IS NOT NULL THEN 'dead-email'
                WHEN ${failedTooOften("prospects")} THEN 'failing'
                WHEN site_findings IS NULL OR site_findings = '' THEN 'no-findings'
                ELSE 'ready'
              END AS why,
              COUNT(*) AS n
         FROM prospects
        WHERE deleted_at IS NULL
          AND sequence_started_at IS NULL
          AND sequence_stopped_at IS NULL
          AND replied_at IS NULL
          AND unsubscribed_at IS NULL
          AND status NOT IN ('interested', 'not-interested', 'customer')
          AND region = ?
        GROUP BY why`,
      [...FAILED_TOO_OFTEN_PARAMS, region],
    );
    const by = new Map(rows.map((r) => [String(r.why), Number(r.n)]));
    const get = (k: string) => by.get(k) ?? 0;
    return {
      ready: get("ready"),
      noEmail: get("no-email"),
      deadEmail: get("dead-email"),
      failing: get("failing"),
      notScanned: get("not-scanned"),
      noWebsite: get("no-website"),
      noFindings: get("no-findings"),
      total: [...by.values()].reduce((a, b) => a + b, 0),
    };
  });
}

/** Takes a prospect out of the sequence for good, with the reason why. */
export async function stopSequence(id: number, reason: string): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      `UPDATE prospects
          SET sequence_stopped_at = COALESCE(sequence_stopped_at, NOW()),
              sequence_stop_reason = COALESCE(sequence_stop_reason, ?)
        WHERE id = ?`,
      [reason.slice(0, 40), id],
    );
  }).catch(() => null);
}

/** They wrote back. Stamps the row and ends the sequence in one go. */
export async function markReplied(id: number): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      `UPDATE prospects
          SET replied_at = COALESCE(replied_at, NOW()),
              sequence_stopped_at = COALESCE(sequence_stopped_at, NOW()),
              sequence_stop_reason = COALESCE(sequence_stop_reason, 'replied')
        WHERE id = ?`,
      [id],
    );
  }).catch(() => null);
}

/**
 * Records that a published address does not work.
 *
 * Matched on the address rather than on an id, because a bounce names the
 * recipient and nothing else we can rely on. Two businesses can genuinely
 * share one — a man with two trading names, an office that handles the post
 * for both — so every row carrying it is marked, which is correct: the
 * address is dead for all of them.
 *
 * The sequence is stopped at the same time, with its own reason, so the
 * follow-ups cannot keep going to a mailbox that has already refused one.
 */
/**
 * Puts right what the mailbox being switched off did to the records.
 *
 * From 2026-12-16 every send was refused because the mail provider had
 * switched the mailbox off, and before that refusal was recognised as ours
 * each one was written down as the business failing — so after three of
 * them a perfectly good business was marked as having a dead address and
 * taken out of the queue. This turns those rows into 'deferred', which
 * never counts against anyone, and brings back any business retired on
 * the strength of them, restarting its sequence only if that is what
 * stopped it. Idempotent: once nothing matches it changes nothing.
 */
export async function undoMailboxSwitchedOff(): Promise<{ rows: number; businesses: number }> {
  const done = await withDb(async (db) => {
    const [rows] = await db.execute<ResultSetHeader>(
      `UPDATE prospect_emails SET status = 'deferred'
        WHERE status = 'failed' AND error REGEXP ?`,
      [SENDING_DISABLED],
    );
    const [businesses] = await db.execute<ResultSetHeader>(
      `UPDATE prospects
          SET sequence_stopped_at = IF(sequence_stop_reason = 'email-dead', NULL, sequence_stopped_at),
              sequence_stop_reason = IF(sequence_stop_reason = 'email-dead', NULL, sequence_stop_reason),
              email_dead_at = NULL,
              email_dead_reason = NULL
        WHERE email_dead_at IS NOT NULL
          AND email_dead_reason REGEXP ?`,
      [SENDING_DISABLED],
    );
    return { rows: rows.affectedRows, businesses: businesses.affectedRows };
  });
  return done ?? { rows: 0, businesses: 0 };
}

export async function markEmailDead(
  email: string,
  reason: string,
): Promise<number> {
  const rows = await withDb(async (db) => {
    const [res] = await db.execute<ResultSetHeader>(
      `UPDATE prospects
          SET email_dead_at = COALESCE(email_dead_at, NOW()),
              email_dead_reason = COALESCE(email_dead_reason, ?),
              sequence_stopped_at = COALESCE(sequence_stopped_at, NOW()),
              sequence_stop_reason = COALESCE(sequence_stop_reason, 'email-dead')
        WHERE LOWER(email) = ?
          AND email_dead_at IS NULL`,
      [reason.slice(0, 200), email.trim().toLowerCase()],
    );
    return res.affectedRows;
  });
  return rows ?? 0;
}

/**
 * Addresses whose domain has never been asked whether it can receive mail.
 *
 * The MX check runs when a business is scanned, so every row scanned before
 * it existed kept whatever address was on the page — including the domains
 * with no mail server that the send log shows being retried every other day.
 * This feeds a sweep over those rows, a few at a time.
 */
export async function listUncheckedAddresses(
  limit = 20,
): Promise<{ id: number; email: string }[] | null> {
  return withDb(async (db) => {
    const [rows] = await db.query<(RowDataPacket & { id: number; email: string })[]>(
      `SELECT id, email FROM prospects
        WHERE email IS NOT NULL AND email <> ''
          AND email_dead_at IS NULL
          AND mx_checked_at IS NULL
          AND deleted_at IS NULL
        ORDER BY id ASC
        LIMIT ?`,
      [limit],
    );
    return rows.map((r) => ({ id: r.id, email: r.email.toLowerCase() }));
  });
}

/** Notes that a row's address has now been checked, whatever the answer was,
 *  so the sweep moves on instead of asking about it again every run. */
export async function markMxChecked(ids: number[]): Promise<void> {
  if (ids.length === 0) return;
  await withDb(async (db) => {
    await db.query(
      `UPDATE prospects SET mx_checked_at = NOW() WHERE id IN (${ids.map(() => "?").join(",")})`,
      ids,
    );
  }).catch(() => null);
}

/**
 * Every prospect that has a phone number, as ids and numbers only.
 *
 * For matching an incoming call notification to a business. Deliberately
 * the whole list rather than a SQL LIKE against the dialled number: the
 * two are written differently every time, and the comparison that works
 * is on the last nine digits, which is not something an index can help
 * with anyway.
 */
export async function listPhoneNumbers(): Promise<
  { id: number; phone: string; name: string }[] | null
> {
  return withDb(async (db) => {
    const [rows] = await db.query<(RowDataPacket & { id: number; phone: string; name: string })[]>(
      `SELECT id, phone, name FROM prospects
        WHERE phone IS NOT NULL AND phone <> '' AND deleted_at IS NULL`,
    );
    return rows.map((r) => ({ id: r.id, phone: String(r.phone), name: String(r.name) }));
  });
}

/** Everyone in a live sequence, so the reply check can compare the whole lot
 *  against one read of the inbox instead of asking once per address. */
export async function listSequenceAddresses(): Promise<{ id: number; email: string }[] | null> {
  return withDb(async (db) => {
    const [rows] = await db.query<(RowDataPacket & { id: number; email: string })[]>(
      `SELECT id, email FROM prospects
        WHERE sequence_started_at IS NOT NULL
          AND sequence_stopped_at IS NULL
          AND replied_at IS NULL
          AND email_dead_at IS NULL
          AND email IS NOT NULL AND email <> ''`,
    );
    return rows.map((r) => ({ id: r.id, email: r.email.toLowerCase() }));
  });
}

/**
 * Honours an unsubscribe click.
 *
 * Separate from stopSequence because this one is permanent and applies to
 * anything we might ever send them, not only the three emails.
 */
export async function unsubscribeProspect(id: number): Promise<boolean> {
  const done = await withDb(async (db) => {
    const [res] = await db.execute<ResultSetHeader>(
      `UPDATE prospects
          SET unsubscribed_at = COALESCE(unsubscribed_at, NOW()),
              sequence_stopped_at = COALESCE(sequence_stopped_at, NOW()),
              sequence_stop_reason = COALESCE(sequence_stop_reason, 'unsubscribed')
        WHERE id = ?`,
      [id],
    );
    return res.affectedRows > 0;
  });
  return done ?? false;
}

/** What has already gone out to one prospect, newest first. */
export type SentEmail = {
  subject: string;
  body: string;
  step: number;
  status: string;
  /** The scheduler, or a person pressing send. */
  sentBy: "auto" | "hand";
  sentAt: string;
};

export async function listProspectEmails(id: number): Promise<SentEmail[] | null> {
  return withDb(async (db) => {
    const [rows] = await db.query<SentEmailRow[]>(
      `SELECT subject, body, step, status, sent_by, sent_at FROM prospect_emails
       WHERE prospect_id = ? ORDER BY id ASC LIMIT 20`,
      [id],
    );
    return rows.map((r) => ({
      subject: r.subject,
      body: r.body,
      step: Number(r.step ?? 1),
      status: r.status,
      sentBy: r.sent_by === "hand" ? "hand" : "auto",
      sentAt: String(r.sent_at),
    }));
  });
}

/**
 * Every town there is a prospect in, with how many, commonest first.
 *
 * Built from the data rather than from the list of areas on the search form,
 * so the filter only ever offers somewhere there is actually something to
 * look at.
 */
export async function listTowns(
  filters: ProspectFilters = {},
): Promise<{ town: string; n: number }[] | null> {
  const { where, params } = whereFor({ ...filters, town: "" });
  const clauses = [...where, "town IS NOT NULL", "town <> ''"];
  return withDb(async (db) => {
    const [rows] = await db.query<(RowDataPacket & { town: string; n: number })[]>(
      `SELECT town, COUNT(*) AS n FROM prospects p
        WHERE ${clauses.join(" AND ")}
        GROUP BY town
        ORDER BY n DESC, town ASC
        LIMIT 60`,
      params,
    );
    return rows.map((r) => ({ town: r.town, n: Number(r.n) }));
  });
}

/**
 * Marks for re-scanning everything that came back without a score or without
 * an address.
 *
 * The scanner only looks at prospects it has never seen, which is right —
 * nobody wants every batch re-fetching the whole list. But it means an
 * improvement to the scanner never reaches the businesses already in the
 * list, and three landed in one day: reading the contact page, decoding
 * obfuscated addresses, and a user agent that firewalls stop rejecting.
 *
 * Only the rows that failed. Anything with both a score and an address is
 * left alone, because re-fetching a site to confirm what we already know is
 * somebody else's bandwidth spent for nothing.
 *
 * Touches scanned_at and nothing else: status, notes, emails sent and the
 * sequence are all untouched.
 */
export async function requeueUnresolved(): Promise<number> {
  const changed = await withDb(async (db) => {
    const [res] = await db.execute<ResultSetHeader>(
      `UPDATE prospects
          SET scanned_at = NULL
        WHERE website IS NOT NULL AND website <> ''
          AND scanned_at IS NOT NULL
          AND (site_score IS NULL OR email IS NULL OR email = '')`,
    );
    return res.affectedRows;
  });
  return changed ?? 0;
}

/**
 * Companies off the register that still have no way to be contacted.
 *
 * They arrive with a name and a registered address, because that is all the
 * register holds. Until a phone number is attached they sit on the call list
 * as something nobody can act on.
 */
export async function listUncontactable(limit = 5): Promise<Prospect[] | null> {
  return withDb(async (db) => {
    const [rows] = await db.query<ProspectRow[]>(
      `SELECT * FROM prospects
        WHERE place_id LIKE 'ch:%'
          AND listing_checked_at IS NULL
          AND (phone IS NULL OR phone = '')
          AND (website IS NULL OR website = '')
        ORDER BY created_at DESC
        LIMIT ?`,
      [limit],
    );
    return rows.map(toProspect);
  });
}

/**
 * Attaches what Google knows to a company we found on the register.
 *
 * Only fills what is empty. A phone number typed in by hand, or a website
 * someone corrected, is not overwritten by a lookup — the same rule the scan
 * follows for addresses.
 */
export async function attachListing(
  id: number,
  found: {
    phone: string;
    websiteUri: string;
    mapsUri: string;
    category: string;
    reviews: number;
    rating: number | null;
  },
): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      `UPDATE prospects
          SET phone = COALESCE(NULLIF(phone, ''), ?),
              website = COALESCE(NULLIF(website, ''), ?),
              maps_uri = COALESCE(NULLIF(maps_uri, ''), ?),
              category = COALESCE(NULLIF(category, ''), ?),
              reviews = GREATEST(reviews, ?),
              rating = COALESCE(rating, ?)
        WHERE id = ?`,
      [
        found.phone.slice(0, 60) || null,
        found.websiteUri.slice(0, 255) || null,
        found.mapsUri.slice(0, 500) || null,
        found.category.slice(0, 120) || null,
        found.reviews,
        found.rating,
        id,
      ],
    );
  }).catch(() => null);
}

/** Stamps a company as looked up, found or not, so the next batch moves on
 *  rather than asking Google the same question forever. */
export async function markListingChecked(id: number): Promise<void> {
  await withDb(async (db) => {
    await db.execute("UPDATE prospects SET listing_checked_at = NOW() WHERE id = ?", [id]);
  }).catch(() => null);
}

/**
 * Writes down a call.
 *
 * Also moves the row on, because a call that leaves the list looking
 * untouched is a call somebody else makes again tomorrow. The outcome sets
 * the status where there is an obvious mapping and leaves it alone where
 * there is not — "no answer" is not a judgement about the business, so it
 * does not overwrite "interested".
 */
export async function logCall(
  id: number,
  call: {
    /** "pending" when the row was written because somebody pressed
     *  Call and nobody has said yet what happened on it. */
    outcome: CallOutcome | typeof NOT_WRITTEN_UP;
    notes: string;
    minutes: number | null;
    caller: string;
    callbackAt: string;
    /** The phone system's id, when the row came from a real call. */
    recordingId?: string;
    /** "phone" when the system wrote it, "hand" when somebody typed it.
     *  Different kinds of evidence, and the page should not present
     *  them as the same one. */
    loggedBy?: "phone" | "hand" | "click";
    /** Which member of staff, by id. Null means the owner. Kept
     *  alongside the name because a rename must not empty somebody's
     *  list of calls to write up. */
    staffId?: number | null;
    /** Our number that showed on their phone, or "by country" where the
     *  phone system picked it itself. Blank when nobody knows, which is
     *  every call written up by hand. */
    shownAs?: string;
  },
): Promise<boolean> {
  const done = await withDb(async (db) => {
    await db.execute(
      `INSERT INTO prospect_calls
         (prospect_id, outcome, notes, minutes, caller, shown_as, staff_id, recording_id, logged_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        call.outcome,
        call.notes.slice(0, 4000) || null,
        call.minutes && call.minutes > 0 ? Math.min(255, call.minutes) : null,
        call.caller.slice(0, 60) || null,
        call.shownAs?.slice(0, 24) || null,
        call.staffId ?? null,
        call.recordingId?.slice(0, 80) || null,
        call.loggedBy ?? "hand",
      ],
    );

    // Anything where a human was on the other end counts as called, which
    // includes getting the gatekeeper — you rang, you just did not get the
    // person. A wrong number says nothing about the business, so it leaves
    // the status alone.
    const status =
      call.outcome === "not-interested"
        ? "not-interested"
        : call.outcome === "spoke" || call.outcome === "call-back" || call.outcome === "gatekeeper"
          ? "called"
          : call.outcome === "no-answer" || call.outcome === "voicemail"
            ? "no-answer"
            : // A wrong number, a dead line, or a call nobody has written
              // up yet all say nothing about the business itself, so the
              // status is left exactly as it was.
              null;

    // A number that does not work is a fact about the line, not about
    // the business. Recorded so the list stops handing the same broken
    // number out, and kept rather than blanked so somebody can see what
    // was tried.
    if (call.outcome === "bad-number") {
      await db.execute(
        `UPDATE prospects
            SET phone_dead_at = COALESCE(phone_dead_at, NOW()),
                phone_dead_reason = COALESCE(phone_dead_reason, ?)
          WHERE id = ?`,
        [call.notes.trim().slice(0, 200) || "Rang it and the number did not work.", id],
      );
    }

    // A call that was only just placed changes nothing about the
    // business yet.
    //
    // This stamped called_at the instant the button was pressed, and
    // called_at is what "contacted" means on the call list — so ringing
    // a number and getting no answer took the business straight off the
    // To contact list and left somebody hunting for it. It is a fact
    // about the business only once the call actually happened, which is
    // when the phone system confirms it or when somebody writes it up.
    if (call.loggedBy === "click") return true;

    await db.execute(
      `UPDATE prospects
          SET called_at = NOW(),
              callback_at = ?,
              status = CASE
                -- A decision already made is not undone by a later call that
                -- went to voicemail.
                WHEN status IN ('interested', 'customer') THEN status
                WHEN ? IS NULL THEN status
                ELSE ?
              END
        WHERE id = ?`,
      [call.callbackAt || null, status, status, id],
    );
    return true;
  });
  return done ?? false;
}

/** Every call made to one business, newest first. */
export async function listProspectCalls(id: number): Promise<ProspectCall[] | null> {
  return withDb(async (db) => {
    const [rows] = await db.query<
      (RowDataPacket & {
        outcome: string;
        notes: string | null;
        minutes: number | null;
        caller: string | null;
        shown_as: string | null;
        called_at: string;
      })[]
    >(
      `SELECT outcome, notes, minutes, caller, shown_as, called_at
         FROM prospect_calls WHERE prospect_id = ?
        ORDER BY called_at DESC LIMIT 25`,
      [id],
    );
    return rows.map((r) => ({
      // Kept as written, not forced into the list of choosable
      // outcomes. A call logged the moment somebody pressed Call has
      // not happened yet; calling that "spoke to them" would be the
      // system inventing a fact about a business.
      outcome: String(r.outcome),
      notes: r.notes ?? "",
      minutes: r.minutes === null ? null : Number(r.minutes),
      caller: r.caller ?? "",
      shownAs: r.shown_as ?? "",
      calledAt: String(r.called_at),
    }));
  });
}

/** Specific prospects, built exactly the way the call list builds them, so a
 *  row shown anywhere else is the same row rather than a thinner copy. */
export async function listProspectsByIds(ids: number[]): Promise<Prospect[] | null> {
  if (ids.length === 0) return [];
  const clean = ids.filter((id) => Number.isInteger(id) && id > 0).slice(0, 100);
  if (clean.length === 0) return [];

  return withDb(async (db) => {
    const [rows] = await db.query<ProspectRow[]>(
      `SELECT p.*,
              (SELECT COUNT(*) FROM prospect_emails e
                WHERE e.prospect_id = p.id AND e.status = 'sent') AS email_count,
              (SELECT c.outcome FROM prospect_calls c
                WHERE c.prospect_id = p.id ORDER BY c.called_at DESC LIMIT 1) AS last_call_outcome,
              (SELECT DATE_FORMAT(c.called_at, '%Y-%m-%d') FROM prospect_calls c
                WHERE c.prospect_id = p.id ORDER BY c.called_at DESC LIMIT 1) AS last_call_at,
              v.token AS preview_token, v.slug AS preview_slug,
              v.created_at AS preview_sent, v.expires_at AS preview_expires,
              v.opens AS preview_opens, v.last_opened_at AS preview_last_open
         FROM prospects p
         -- The newest page built for them, when there is one. A left join
         -- on one row rather than six subselects down a list of hundreds.
         LEFT JOIN prospect_previews v
           ON v.id = (SELECT MAX(v2.id) FROM prospect_previews v2 WHERE v2.prospect_id = p.id)
        WHERE p.id IN (${clean.map(() => "?").join(",")})
        ORDER BY FIELD(p.id, ${clean.map(() => "?").join(",")})`,
      [...clean, ...clean],
    );
    return rows.map(toProspect);
  });
}

/**
 * Takes everything that came from the Companies House register back off the
 * call list.
 *
 * The register's rows are the only ones whose place_id is prefixed "ch:", so
 * they can be lifted out without touching a single business found through
 * Google.
 *
 * Anything already emailed or rung is deliberately kept. Deleting a prospect
 * you have spoken to throws away the call log and the email history with it,
 * and "I pressed the wrong button" is not a good enough reason to lose a
 * conversation that actually happened. Those are reported back instead so
 * they can be dealt with one at a time.
 */
export async function deleteProspectsFromRegister(): Promise<{
  deleted: number;
  kept: number;
} | null> {
  const CONTACTED_P = "(p.emailed_at IS NOT NULL OR p.called_at IS NOT NULL)";

  return withDb(async (db) => {
    const [countRows] = await db.query<RowDataPacket[]>(
      `SELECT
         COALESCE(SUM(${CONTACTED_P}), 0) AS contacted,
         COUNT(*) AS total
       FROM prospects p
       WHERE p.place_id LIKE 'ch:%' AND p.deleted_at IS NULL`,
    );

    const total = Number(countRows[0]?.total ?? 0);
    const kept = Number(countRows[0]?.contacted ?? 0);
    if (total === 0) return { deleted: 0, kept: 0 };

    // Moved to the deleted folder, not removed.
    //
    // This was a real DELETE, and it was the one place in the whole
    // admin where something could be destroyed outright — which made
    // the rule everywhere else ("deleting puts it in the folder, and
    // the folder keeps it") not actually true. A clear-out of a few
    // hundred imported companies is exactly the moment somebody
    // realises one of them was worth keeping.
    const [result] = await db.execute<ResultSetHeader>(
      `UPDATE prospects p
          SET p.deleted_at = NOW()
        WHERE p.place_id LIKE 'ch:%'
          AND p.deleted_at IS NULL
          AND NOT ${CONTACTED_P}`,
    );

    return { deleted: result.affectedRows, kept };
  });
}

/**
 * Moves a prospect to the deleted folder, or brings it back.
 *
 * Nothing is destroyed. The usual reason for pressing delete on this page is
 * a bulk action that went further than intended, and the usual thing wanted
 * ten seconds later is it back — so the row keeps its notes, its call log and
 * its email history, and simply stops appearing in the lists.
 */
export async function setProspectDeleted(id: number, deleted: boolean): Promise<boolean> {
  const result = await withDb(async (db) => {
    const [res] = await db.execute<ResultSetHeader>(
      `UPDATE prospects SET deleted_at = ${deleted ? "NOW()" : "NULL"} WHERE id = ?`,
      [id],
    );
    return res.affectedRows > 0;
  });

  return result ?? false;
}

/**
 * Fills in a call the phone system has just told us about.
 *
 * Pressing Call writes a row straight away, because the write-up prompt
 * has to appear whether or not the phone system ever calls back — if it
 * only appeared on the webhook, then a webhook that was never
 * registered means nobody is ever asked anything, and the first sign of
 * it is an empty call log a fortnight later. That is exactly what
 * happened.
 *
 * So when the end-of-call notification does arrive, it belongs on the
 * row that is already there rather than beside it. Matched on the
 * business and a short window, because a person rings one business at a
 * time: two rows for one call would double every count on the page.
 *
 * Returns false when there is nothing to attach it to — a call made
 * from the softphone rather than from here — and the caller writes a
 * new row instead.
 */
export async function attachPhoneCall(
  prospectId: number,
  call: {
    outcome: CallOutcome;
    minutes: number | null;
    recordingId: string;
    staffId: number | null;
    caller: string;
  },
): Promise<boolean> {
  const done = await withDb(async (db) => {
    const [res] = await db.execute<ResultSetHeader>(
      `UPDATE prospect_calls
          SET outcome = ?,
              minutes = COALESCE(?, minutes),
              recording_id = COALESCE(NULLIF(?, ''), recording_id),
              logged_by = 'phone',
              caller = COALESCE(caller, ?),
              staff_id = COALESCE(staff_id, ?)
        WHERE prospect_id = ?
          AND logged_by = 'click'
          AND reviewed_at IS NULL
          -- A call placed from here in the last half hour. Longer and a
          -- notification could land on a different attempt entirely.
          AND called_at >= DATE_SUB(NOW(), INTERVAL 30 MINUTE)
        ORDER BY called_at DESC
        LIMIT 1`,
      [
        call.outcome,
        call.minutes && call.minutes > 0 ? Math.min(255, call.minutes) : null,
        call.recordingId.slice(0, 80),
        call.caller.slice(0, 60) || null,
        call.staffId ?? null,
        prospectId,
      ],
    );
    // Deliberately changes nothing about the business.
    //
    // Knowing a call happened is not the same as knowing what came of
    // it, and "contacted" is a claim about the second one. A business
    // stays on the list until somebody has said what was said — which
    // is the job, and the red count at the top chases it until it is
    // done.
    return res.affectedRows > 0;
  });

  return done ?? false;
}

/**
 * Marks a number as one that does not work.
 *
 * Separate from logCall because the write-up prompt reaches it by a
 * different road: that row already exists, so there is nothing to
 * insert, only a number to retire.
 */
export async function markPhoneDead(prospectId: number, reason: string): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      `UPDATE prospects
          SET phone_dead_at = COALESCE(phone_dead_at, NOW()),
              phone_dead_reason = COALESCE(phone_dead_reason, ?)
        WHERE id = ?`,
      [reason.trim().slice(0, 200) || "Rang it and the number did not work.", prospectId],
    );
  }).catch(() => null);
}
