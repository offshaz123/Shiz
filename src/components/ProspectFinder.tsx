"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ContactFilter } from "@/lib/prospects";
import { URGENCY_WORD, planCall } from "@/lib/call-priority";
import { noteProblem } from "@/lib/call-notes";
import { NOTE_RULE, exampleNote } from "@/lib/note-examples";
import { callScript } from "@/lib/call-script";
import { CallScriptPanel } from "./CallScriptPanel";
import { PreviewBadge } from "./PreviewBadge";
import { callbackProblem } from "@/lib/callback";
import {
  CALL_LABEL,
  CALL_OUTCOMES,
  STATUSES,
  type CallOutcome,
  type Prospect,
  type ProspectStatus,
  callLabel
} from "@/lib/prospect-types";
import { industries } from "@/content/industries";
import { areaGroups, cities } from "@/content/areas";
import { usAreaGroups, usCities } from "@/content/areas-us";
import { REGION_INFO, callableNow, callingWindow, type Region } from "@/lib/regions";
import { tradeName } from "@/lib/trade-names";
import { siteConfig } from "@/lib/site-config";
import { buildDraft } from "@/lib/prospect-outreach";
import { callTemplates, type TemplateKey } from "@/lib/call-templates";

/**
 * The call list.
 *
 * Type a trade and a town, and it gives you the businesses Google has for it,
 * fewest reviews first, phone number already there. Everything found is kept,
 * so the list builds up as you search more areas rather than vanishing when
 * you close the tab.
 *
 * Review count is the filter because it is the only honest read we can get on
 * how established a business is. Four hundred reviews means they have been
 * doing fine without us for years. Eleven means they are still building, and
 * far more likely to pick up the phone.
 *
 * The rating filter exists for the opposite reason: a business sitting on 3.1
 * stars has a reputation problem that no amount of advertising fixes, and
 * selling them ads first would be selling them the wrong thing. A business
 * with no rating at all is kept, not filtered out — no reviews yet is a
 * better prospect than mediocre ones, and it would be daft to exclude them
 * for failing a test they cannot take.
 *
 * The website score is NOT fetched up front. Scanning twenty sites takes a
 * minute and most of them you will never ring. Press Scan on the row you care
 * about and it is saved against them.
 */

/**
 * Why a scan did not produce a score, in words you could say on the phone.
 *
 * "Wouldn't load" covered all of these, which threw away the most useful
 * part: a business whose domain does not resolve at all is a different
 * conversation from one whose server hiccupped for a second, and both are
 * different from a page that is a PDF.
 */
const SCAN_ERRORS: Record<string, string> = {
  unreachable: "their server returned an error",
  unreadable: "their site couldn't be read",
  no_website: "no website on file",
  blocked_by_site: "their host blocked our scanner",
  dns_failed: "domain doesn't resolve",
  not_html: "not a web page",
  invalid_url: "bad web address",
  too_many_redirects: "too many redirects",
  blocked_address: "address not allowed",
  unsupported_port: "address not allowed",
  unsupported_protocol: "address not allowed",
};

const ERRORS: Record<string, string> = {
  no_key: "GOOGLE_PLACES_KEY isn't set on the server, so searching won't work.",
  budget: "This month's Google lookup allowance is spent. It resets on the 1st.",
  error: "Google didn't answer. Try again in a minute.",
  query_too_short: "Say what you're after and where — e.g. car detailing in Romford.",
  unauthorised: "Session expired. Reload the page and log in again.",
  no_database: "No database connection, so nothing can be saved.",
};

const STATUS_LABEL: Record<ProspectStatus, string> = {
  new: "Not called",
  called: "Called",
  interested: "Interested",
  "not-interested": "Not interested",
  "no-answer": "No answer",
  customer: "Customer",
};

/**
 * The colour down the left edge of a row: what has happened to this business.
 *
 * On the Contacted list everything has had something done to it, and until
 * now they all looked identical — a business that has had one email and not
 * replied read exactly like one that was rung and said no. The distinction
 * that matters most is the first one: emailed and nothing else, which means
 * a sequence is running and there is nothing to do but wait.
 */
function edge(p: Prospect): string {
  if (p.unsubscribedAt) return "border-l-4 border-l-red-500/70";
  if (p.repliedAt) return "border-l-4 border-l-sky-500";
  if (p.emailDeadAt || p.phoneDeadAt) return "border-l-4 border-l-amber-500";
  switch (p.status) {
    case "customer":
      return "border-l-4 border-l-violet-500";
    case "interested":
      return "border-l-4 border-l-sky-500";
    case "not-interested":
      return "border-l-4 border-l-border";
    case "called":
    case "no-answer":
      return "border-l-4 border-l-amber-500";
    default:
      // Emailed and nothing since. Green, because it is the state where the
      // machinery is doing the work on its own.
      return p.emailedAt ? "border-l-4 border-l-emerald-500" : "";
  }
}

const STATUS_STYLE: Record<ProspectStatus, string> = {
  new: "border-border text-muted",
  called: "border-border text-foreground",
  interested: "border-emerald-500/50 bg-emerald-500/10 text-emerald-500",
  "not-interested": "border-border text-muted line-through",
  "no-answer": "border-amber-500/50 bg-amber-500/10 text-amber-500",
  customer: "border-emerald-500/50 bg-emerald-500/20 text-emerald-400",
};

/**
 * The status filter.
 *
 * "Any status" rather than "Everyone", because the tabs above already have an
 * Everyone, and two buttons on one screen carrying the same word for
 * different things is how somebody new ends up looking at the wrong list and
 * ringing a customer.
 */
const FILTERS = [
  { value: "to-call", label: "Not answered yet" },
  { value: "all", label: "Any status" },
  { value: "interested", label: "Interested" },
  { value: "not-interested", label: "Not interested" },
  { value: "customer", label: "Customers" },
  { value: "deleted", label: "Deleted" },
] as const;

/**
 * The trades to offer, taken straight from the industries the site sells to
 * rather than a list invented here. If a sector is added to
 * content/industries.ts it turns up on this page without anyone remembering
 * to come and add it.
 *
 * "&" is dropped because it means nothing to a Google text search — "Garages
 * & MOT" finds less than "Garages MOT".
 */
function tradesFor(slug: string): string[] {
  const industry = industries.find((i) => i.slug === slug);
  return (industry?.examples ?? []).map((e) => e.replace(/\s*&\s*/g, " "));
}

/**
 * Every trade across every industry, for when no industry is picked.
 *
 * Picking "All industries" used to hide the search panel entirely, so the
 * one view that shows everything was also the one view you could not search
 * from. You can still type anything into the box at the top, but a row of
 * buttons you can see beats a box you have to think of something to put in.
 */
function allTrades(): { industry: string; trades: string[] }[] {
  return industries
    .map((i) => ({
      industry: i.name,
      trades: (i.examples ?? []).map((e) => e.replace(/\s*&\s*/g, " ")),
    }))
    .filter((group) => group.trades.length > 0);
}

function tone(score: number): string {
  if (score >= 8) return "text-emerald-500";
  if (score >= 6) return "text-amber-500";
  return "text-red-500";
}

type Busy = { scanning?: boolean; scanError?: string };


/**
 * What a search did, said plainly.
 *
 * Google is asked for businesses and the answer is then filtered by review
 * count before anything is saved, so "found twenty, kept none" is an ordinary
 * outcome — and until this existed it looked exactly like "found nothing",
 * which sends you looking for a fault that is not there. The review cap is
 * named because it is almost always the thing that did it: a city centre
 * trade with a cap of 25 filters out the entire high street.
 */
function searchOutcome(query: string, found: number, dropped: number, cap: number): string {
  if (!Number.isFinite(found) || found === 0) {
    return `Google found nothing for "${query}". Try different wording, or a bigger area.`;
  }
  const kept = found - (Number.isFinite(dropped) ? dropped : 0);
  if (kept <= 0) {
    return `Found ${found} for "${query}", and every one had more than ${cap} reviews, so none were kept. Raise "Max reviews" and search again.`;
  }
  if (dropped > 0) {
    return `Found ${found} for "${query}", kept ${kept}. The other ${dropped} had more than ${cap} reviews.`;
  }
  return `Found ${found} for "${query}", all kept.`;
}

export type Speed = {
  score: number;
  fromRealUsers: boolean;
  metrics: { label: string; value: string; rating: string; why: string }[];
};

export type SentEmail = {
  subject: string;
  body: string;
  step: number;
  status: string;
  sentAt: string;
};

/**
 * What to do about this business next, in one line.
 *
 * The call list answers "who is worth ringing". Once you are looking at one
 * of them the question changes to "what now", and the answer is sitting in
 * four or five fields that nobody wants to read and weigh up at nine in the
 * morning with a phone in their hand. So it gets said outright.
 *
 * Ordered by what overrules what: a request not to be contacted beats
 * everything, a reply beats the sequence, and the sequence beats a nudge to
 * write to them.
 */
function nextMove(p: Prospect): string {
  if (p.unsubscribedAt) return "Leave them. They asked not to be contacted again.";
  if (p.callbackAt) {
    const due = p.callbackAt.slice(0, 10);
    const today = new Date().toISOString().slice(0, 10);
    if (due <= today) return `You said you would ring them back on ${due}. Ring them.`;
  }
  if (p.status === "not-interested") return "Leave them. Marked not interested.";
  if (p.status === "customer") return "They are a customer. Nothing to chase here.";
  if (p.repliedAt) return "They have written back — the follow-ups have stopped. Answer them yourself.";
  if (p.status === "interested") return "Interested: ring them and get a time in the diary.";

  const sent = { length: p.emailCount };
  if (!p.website) return `No website at all — which is the pitch. Ring them on ${p.phone || "the number on their listing"}.`;
  if (p.scannedAt === null) return "Scan their site first, so there is something to open with.";
  if (!p.email) return `No email published on their site. Ring them on ${p.phone || "the listing number"}.`;
  // Before the bounce handling this row read as three emails ignored. They
  // never arrived, and that is worth telling the business when you ring.
  if (p.emailDeadAt)
    return `The address on their site (${p.email}) bounces, so nothing we sent arrived. Ring them on ${p.phone || "the listing number"} — and tell them their email is broken.`;
  // Said before anything that tells somebody to ring: a line reading
  // "ring them on 0161..." above a number already proved dead is how
  // the same wasted call happens three times.
  if (p.phoneDeadAt)
    return p.email
      ? `The number does not work${p.phoneDeadReason ? ` — ${p.phoneDeadReason}` : ""}. Email them on ${p.email} instead, or find a new number on their site.`
      : `The number does not work${p.phoneDeadReason ? ` — ${p.phoneDeadReason}` : ""}. There is no email either, so this one needs a new number before it is worth anything.`;

  if (sent.length === 0) return "Write the first email. The scan has given you the opening line.";
  if (sent.length >= 3) {
    return "Three emails, no answer. One phone call is worth a try, then leave it alone.";
  }
  if (p.sequenceStoppedAt) {
    return "Follow-ups are off. If they are still worth it, ring them rather than emailing again.";
  }
  return sent.length === 1
    ? "Emailed once. The day 3 follow-up goes on its own — nothing to do unless you fancy ringing."
    : "Two emails in. The last one goes on day 5, then it stops.";
}

/**
 * Where the mail actually gets sent from.
 *
 * A plain mailto: link does nothing on a machine with no desktop mail client
 * registered, which is the case here — the inbox lives in Hostinger webmail in
 * a browser tab. There is no documented way to pre-fill that compose box from
 * a URL, so the draft goes to the clipboard and webmail opens beside it: one
 * paste, and it keeps working if the mail ever moves to Gmail or Outlook.
 */
const WEBMAIL_URL = "https://mail.hostinger.com";

/** Kept for a phone, where mailto: does have a handler and opens Mail with
 *  everything already filled in. */
function mailtoHref(to: string, subject: string, body: string): string {
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Copies without assuming the async clipboard API is there: it needs a secure
 *  context and a permission that an embedded or older browser may refuse. */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const box = document.createElement("textarea");
      box.value = text;
      box.setAttribute("readonly", "");
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(box);
      return ok;
    } catch {
      return false;
    }
  }
}

export function ProspectFinder({
  regions = ["uk"],
  canDial = false,
  callerName = "",
}: {
  regions?: Region[];
  /** True when the phone system is connected and this person has an
   *  extension. Without both, the Call button would be a button that
   *  cannot work, which is worse than no button. */
  canDial?: boolean;
  /** Whoever is signed in, so the script says their name and not
   *  somebody else's. */
  callerName?: string;
}) {
  const [query, setQuery] = useState("");
  const [town, setTown] = useState("");
  const [industry, setIndustry] = useState("");
  const [maxReviews, setMaxReviews] = useState(50);
  const [minRating, setMinRating] = useState(0);
  // Any status by default. The To contact / Contacted tabs already decide
  // what you are looking at, and opening the page pre-filtered on top of
  // that hid rows for a reason nobody had chosen.
  const [status, setStatus] = useState<string>("all");

  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [busy, setBusy] = useState<Record<number, Busy>>({});
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [sort, setSort] = useState<"default" | "worst-site">("default");
  // Which half of the list you are looking at. Anyone who has been emailed or
  // rung leaves the list of people still to approach, because the whole job
  // of that list is "who have we not got to yet".
  const [contact, setContact] = useState<ContactFilter>("not-contacted");
  /**
   * Which slice of the list is on screen.
   *
   * Asked for because the page was one column with everything in it, and
   * the two jobs somebody actually sits down to do are different jobs: ring
   * the ones with no website, or work through the ones whose site is poor.
   * Scrolling past the first to reach the second is not a filter, it is a
   * scroll, and after a week nobody does it.
   */
  const [view, setView] = useState<
    "warm" | "today" | "no-site" | "has-site" | "no-answer" | "called" | "all"
  >("warm");

  /**
   * Which country's list.
   *
   * The whole page is one market at a time, deliberately. Mixing them
   * would mean a caller in one afternoon jumping between businesses that
   * are open and businesses where it is four in the morning, and an
   * opening line about the UK market said to somebody in Texas.
   */
  const [region, setRegion] = useState<Region>(regions[0] ?? "uk");

  /** Fixed for the life of the page, so every row and every tab agree about
   *  what "today" means even if somebody leaves it open over midnight. */
  const [now] = useState(() => Date.now());

  /** The on-demand run of the daily rotation, and how far through it this
   *  sitting has already got, so a second press looks somewhere new. */
  const [finding, setFinding] = useState(false);
  const [findNote, setFindNote] = useState("");
  const [findOffset, setFindOffset] = useState(0);
  const [counts, setCounts] = useState<{ notContacted: number; contacted: number } | null>(null);
  const [moved, setMoved] = useState("");
  /** What the last search actually did, in words. Without this a search that
   *  found twenty businesses and filtered every one of them out looks
   *  identical to one that found nothing at all. */
  const [searchNote, setSearchNote] = useState("");
  // Which town's prospects to show. Separate from the town box above, which
  // says where the next *search* runs — this one filters what is already in
  // the list, so you can work one area at a time on the phone.
  const [townFilter, setTownFilter] = useState("");
  const [towns, setTowns] = useState<{ town: string; n: number }[]>([]);
  const [scanAllState, setScanAllState] = useState<{ running: boolean; done: number }>({
    running: false,
    done: 0,
  });
  /**
   * One business on the screen at a time.
   *
   * The list is right for picking, and wrong for an hour of calling: a
   * screen of forty businesses is forty small decisions about which one
   * to ring before any ringing happens, and the ones at the bottom never
   * get rung at all. In this mode there is one business, the buttons to
   * work it, and Next.
   *
   * Which one is left is worked out from the ids already finished rather
   * than from a position in the list, because logging a call reloads the
   * list and a business usually leaves it — an index would skip whoever
   * moved up into the gap.
   */
  const [solo, setSolo] = useState(false);
  const [handled, setHandled] = useState<number[]>([]);

  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  /**
   * Fetches the list and touches no state, so it is safe to call from an
   * effect. React's lint rightly refuses a setState in an effect body — it
   * causes a second render before the first has painted — so every setState
   * below happens after the await, in the continuation.
   */
  type ListPayload = {
    prospects: Prospect[];
    counts: { notContacted: number; contacted: number } | null;
    towns: { town: string; n: number }[];
  };

  async function fetchList(): Promise<ListPayload> {
    const params = new URLSearchParams({
      maxReviews: String(maxReviews),
      minRating: String(minRating),
      status,
      contact,
      industry,
      town: townFilter,
      sort,
      region,
    });
    const res = await fetch(`/api/admin/prospects?${params}`);
    const data = await res.json();
    if (!res.ok) throw new Error(ERRORS[data?.error] ?? "Couldn't load the list.");
    return {
      prospects: data.prospects as Prospect[],
      counts: (data.counts ?? null) as ListPayload["counts"],
      towns: (data.towns ?? []) as ListPayload["towns"],
    };
  }

  // Reload whenever a filter moves. The list is the thing on this page; the
  // search box only adds to it.
  useEffect(() => {
    let cancelled = false;
    fetchList()
      .then((payload) => {
        if (cancelled) return;
        setProspects(payload.prospects);
        setCounts(payload.counts);
        setTowns(payload.towns);
        setError("");
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message || "Couldn't reach the server.");
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
    // region is in here for a reason: without it, pressing United States
    // changed the switch, the area lists and the heading, and left the
    // British businesses on screen underneath. Every one of those looked
    // right, which is what made it worth catching by looking at the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maxReviews, minRating, status, contact, industry, townFilter, sort, region]);

  /**
   * Works through every unscanned prospect, a batch at a time.
   *
   * The server scans eight per call and tells us whether more are waiting, so
   * this loops rather than asking it to do hundreds in one request — which on
   * this hosting would be a long-running process and a timeout. The count
   * climbs as it goes so a long run does not look like a hang.
   */
  async function scanAll(retryFailed = false) {
    setScanAllState({ running: true, done: 0 });
    setError("");
    try {
      // Everything that came back without a score or an address goes back in
      // the queue first, so improvements to the scanner reach the businesses
      // already on the list and not only the ones found after.
      if (retryFailed) {
        await fetch("/api/admin/prospects/scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "requeue" }),
        }).catch(() => null);
      }
      let total = 0;
      for (let round = 0; round < 40; round++) {
        const res = await fetch("/api/admin/prospects/scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(ERRORS[data?.error] ?? "Couldn't scan.");
        total += Number(data.scanned ?? 0) + Number(data.unreadable ?? 0);
        setScanAllState({ running: true, done: total });
        if (data.done) break;
      }
      const payload = await fetchList();
      setProspects(payload.prospects);
      setCounts(payload.counts);
      setTowns(payload.towns);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't reach the server.");
    } finally {
      setScanAllState((s) => ({ running: false, done: s.done }));
    }
  }

  /**
   * Phone numbers for the companies that came off the register.
   *
   * They arrive with a name and a registered address and nothing to ring,
   * because the register lists legal entities rather than shop fronts. This
   * asks Google for the rest, five at a time, because each one spends a
   * lookup out of the same daily allowance the search uses.
   */
  /**
   * Clears everything that arrived from the Companies House register.
   *
   * The same action exists on the company page, but this is where the mess
   * is visible, and sending somebody to another screen to undo what they are
   * looking at is a poor way to arrange a tool.
   */
  async function removeRegisterAdds() {
    if (
      !window.confirm(
        "Move every company that came from the Companies House register to Deleted?\n\nAnything you have already emailed or rung is kept. Businesses found through Google are not touched. Nothing is destroyed — they go to the Deleted folder and can be put back.",
      )
    ) {
      return;
    }
    setSearchNote("Removing…");
    try {
      const res = await fetch("/api/admin/company", { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setSearchNote(data?.message ?? "Couldn't remove them.");
        return;
      }
      setSearchNote(
        `${data.deleted} moved to Deleted.` +
          (data.kept > 0 ? ` ${data.kept} kept — already emailed or rung.` : ""),
      );
      await load();
    } catch {
      setSearchNote("Couldn't reach the server.");
    }
  }

  async function findListings() {
    setScanAllState({ running: true, done: 0 });
    setError("");
    try {
      let found = 0;
      let missing = 0;
      for (let round = 0; round < 20; round++) {
        const res = await fetch("/api/admin/prospects/scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "find-listings" }),
        });
        const data = await res.json();
        found += Number(data.found ?? 0);
        missing += Number(data.missing ?? 0);
        setScanAllState({ running: true, done: found });
        if (!res.ok) {
          setError(ERRORS[data?.error] ?? "Couldn't look those up.");
          break;
        }
        if (data.done) break;
      }
      const payload = await fetchList();
      setProspects(payload.prospects);
      setCounts(payload.counts);
      setTowns(payload.towns);
      setSearchNote(
        found || missing
          ? `Found numbers for ${found}. ${missing} aren't on Google yet — ring the registered address or leave them.`
          : "Nothing waiting for a number.",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't reach the server.");
    } finally {
      setScanAllState((s) => ({ running: false, done: s.done }));
    }
  }

  /** The Refresh button. An event handler, so it can show progress. */
  async function load() {
    setLoading(true);
    setError("");
    // Refresh is the deliberate "show me the list as it stands", so the
    // receipt from the last search goes with it. It is not cleared when a
    // filter moves, because the search resets the filters itself and would
    // wipe its own message a moment after writing it.
    setSearchNote("");
    try {
      const payload = await fetchList();
      setProspects(payload.prospects);
      setCounts(payload.counts);
      setTowns(payload.towns);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't reach the server.");
    } finally {
      setLoading(false);
      setLoaded(true);
    }
  }

  /**
   * Runs today's rotation now rather than waiting for 6:17.
   *
   * Here because a new market starts empty: the American list had nothing
   * on it and ten searches a day is a slow way to find out whether it is
   * worth working.
   */
  async function findNow() {
    if (finding) return;
    setFinding(true);
    setFindNote("");
    try {
      const res = await fetch("/api/admin/prospects/find", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ region, count: 10, offset: findOffset }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFindNote(ERRORS[data?.error] ?? "That didn't work. Try again in a minute.");
      } else {
        setFindOffset((n) => n + 10);
        setFindNote(
          data.found > 0
            ? `${data.found} found in ${data.searches} searches of ${data.industry}.` +
                (data.stopped ? ` Stopped: ${data.stopped}.` : "")
            : `Nothing new from ${data.searches} searches${
                data.stopped ? ` — ${data.stopped}` : ". Press again to try other places."
              }`,
        );
        await load();
      }
    } catch {
      setFindNote("Couldn't reach the server.");
    } finally {
      setFinding(false);
    }
  }

  async function search(e?: React.FormEvent, override?: string) {
    e?.preventDefault();
    if (searching) return;

    const text = override ?? query;
    if (override) setQuery(override);
    setSearching(true);
    setError("");

    try {
      const res = await fetch("/api/admin/prospects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text, maxReviews, industry, town: town.trim(), region }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(ERRORS[data?.error] ?? "That search didn't work.");
      } else {
        // A fresh search shows what it found under whatever status, but it
        // stays on the people still to approach. Dropping back to "everyone"
        // put businesses already emailed back in among the new ones, which
        // is the one thing this page is meant to keep apart.
        setStatus("all");
        setContact("not-contacted");
        // A search that just ran in Barking should not come back filtered to
        // Romford because that is where you were working an hour ago.
        setTownFilter("");
        setProspects(data.prospects as Prospect[]);
        if (data.counts) setCounts(data.counts as { notContacted: number; contacted: number });
        setSearchNote(searchOutcome(text, Number(data.found), Number(data.dropped), maxReviews));
        if (!data.saved) setError(ERRORS.no_database);
      }
    } catch {
      setError("Couldn't reach the server.");
    } finally {
      setSearching(false);
    }
  }

  /**
   * Takes a business off the "to contact" list the moment it has been
   * written to, rather than leaving it there until the next reload looking
   * like it still needs doing.
   *
   * The line it leaves behind is the receipt: the row vanishing on its own
   * with nothing said would read as something having gone wrong.
   */
  function done(id: number) {
    setHandled((was) => (was.includes(id) ? was : [...was, id]));
  }

  function markContacted(id: number, name: string) {
    setCounts((c) => (c ? { notContacted: c.notContacted - 1, contacted: c.contacted + 1 } : c));
    if (contact !== "not-contacted") return;
    setMoved(`${name} → Contacted`);
    window.setTimeout(() => {
      setProspects((list) => list.filter((p) => p.id !== id));
      setMoved("");
    }, 2500);
  }

  function patch(id: number, changes: Partial<Prospect>) {
    setProspects((list) => {
      const next = list.map((p) => (p.id === id ? { ...p, ...changes } : p));
      // Setting a status lifts that row to the top of its group, so the thing
      // you just did is in front of you rather than somewhere down a list of
      // forty. Only for a status: retyping a note should not move the row
      // out from under the cursor.
      if (!changes.status) return next;
      const moved = next.find((p) => p.id === id);
      return moved ? [moved, ...next.filter((p) => p.id !== id)] : next;
    });
  }

  /** Moves a row to the deleted folder, or brings it back. */
  async function setDeleted(id: number, deleted: boolean) {
    try {
      const res = await fetch("/api/admin/prospects", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, deleted }),
      });
      if (!res.ok) {
        setSearchNote("Couldn't do that.");
        return;
      }
      setSearchNote(deleted ? "Moved to Deleted." : "Put back on the list.");
      await load();
    } catch {
      setSearchNote("Couldn't reach the server.");
    }
  }

  async function save(
    id: number,
    changes: { status?: ProspectStatus; notes?: string; siteScore?: number; email?: string },
  ) {
    patch(id, changes as Partial<Prospect>);
    await fetch("/api/admin/prospects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...changes }),
    }).catch(() => null);
  }

  /**
   * Scans one business, the same way the batch does.
   *
   * It used to call the free-audit endpoint, which returns a score and
   * nothing else — so a row scanned from this button got a number and never
   * got an email address or the findings to open a call with, while a row
   * scanned by the batch got all three. Two businesses sat in the list
   * showing a site score and no address while publishing one in a plain
   * mailto link on their homepage.
   */
  async function scan(p: Prospect) {
    if (!p.website || busy[p.id]?.scanning) return;
    setBusy((b) => ({ ...b, [p.id]: { scanning: true } }));

    try {
      const res = await fetch("/api/admin/prospects/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: p.id }),
      });
      const data = await res.json();
      if (res.ok) {
        setBusy((b) => ({ ...b, [p.id]: {} }));
        // Straight from the server rather than guessed at locally: the scan
        // writes the score, the findings and the address, and the row should
        // show what was actually written.
        const payload = await fetchList();
        setProspects(payload.prospects);
        setCounts(payload.counts);
      } else {
        const reason = typeof data?.error === "string" ? data.error : "";
        setBusy((b) => ({
          ...b,
          [p.id]: { scanError: SCAN_ERRORS[reason] ?? "wouldn't load" },
        }));
      }
    } catch {
      setBusy((b) => ({ ...b, [p.id]: { scanError: "couldn't reach the server" } }));
    }
  }

  // Which places the search form offers. Suburbs here, suburbs by state
  // there, and the two never mix: a Google search for a British town
  // while the region says America returns nothing anybody wants.
  const groups = region === "us" ? usAreaGroups : areaGroups;
  const bigPlaces = region === "us" ? usCities : cities;

  const noSite = prospects.filter((p) => !p.website);
  const withSite = prospects.filter((p) => p.website);

  /**
   * The warmest businesses on the list: the ones who have been back to
   * look at the page we built them.
   *
   * Walid's point, and he was right about the shape of it: the list was
   * a mix. A business that had opened its new homepage four times sat
   * somewhere in the middle of two hundred strangers with nothing to
   * mark it out, and these are the only rows on the page where somebody
   * has actually done something. They are the first call of the day.
   */
  const warm = prospects
    .filter((p) => (p.preview?.opens ?? 0) > 0)
    .sort((a, b) => (b.preview?.opens ?? 0) - (a.preview?.opens ?? 0));

  /**
   * Rung, nobody picked up.
   *
   * Its own tab because otherwise it is nowhere: a business rung once
   * with no answer goes back into the pile and the only way to find it
   * again is to remember the name. Second attempts are most of this job
   * and they were the hardest thing on the page to do.
   */
  const noAnswer = prospects.filter((p) => p.lastCall?.outcome === "no-answer");

  /** Rung and dealt with, whatever the outcome. The record. */
  const called = prospects.filter((p) => p.lastCall && p.lastCall.outcome !== "no-answer");

  /**
   * The ones worth ringing before lunch.
   *
   * Taken straight from the same urgency the rows already show, rather than
   * from a second rule written here — a tab that disagrees with the badge
   * on the row it contains is worse than no tab.
   */
  const ringToday = prospects.filter((p) => planCall(p, now).urgency === "today");

  /**
   * The tab's businesses in the order the tab shows them, which is the
   * order one-at-a-time hands them over in. Same order, so the mode is
   * a different way of looking at the same work rather than a second
   * queue that disagrees with the first.
   */
  const inView =
    view === "warm"
      ? warm
      : view === "today"
        ? ringToday
        : view === "no-site"
          ? noSite
          : view === "has-site"
            ? withSite
            : view === "no-answer"
              ? noAnswer
              : view === "called"
                ? called
                : [...noSite, ...withSite];
  const left = inView.filter((p) => !handled.includes(p.id));
  const one = left[0];
  const atNumber = inView.length - left.length + 1;

  return (
    <div>
      {/* Which country. Only drawn when there is a choice: somebody with
          one market should not have to look at a switch with one setting
          on it. */}
      {regions.length > 1 && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {regions.map((key) => {
            const info = REGION_INFO[key];
            const here = region === key;
            const open = callableNow(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setRegion(key);
                  setHandled([]);
                  // The town box holds a place in the other country, and
                  // the filter holds a town that does not exist in this
                  // list. Both would silently return nothing.
                  setTown("");
                  setTownFilter("");
                }}
                className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
                  here
                    ? "border-brand-pink bg-brand-pink/10 text-foreground"
                    : "border-border text-muted hover:text-foreground"
                }`}
              >
                {info.name}
                {/* Whether it is a sensible hour to be ringing. The person
                    doing the ringing is in Pakistan, so their afternoon is
                    Britain's morning and the middle of America's night. */}
                <span
                  className={`ml-2 text-[11px] font-semibold ${
                    open ? "text-emerald-500" : "text-muted"
                  }`}
                >
                  {open ? "open now" : "closed now"}
                </span>
              </button>
            );
          })}
          <span className="text-[11px] text-muted">
            {REGION_INFO[region].name} office hours are{" "}
            <b className="text-foreground">{callingWindow(region, 5)}</b> in Pakistan.
          </span>
        </div>
      )}

      {/* Finding more businesses is a job somebody does now and then; the
          call list is the job somebody does every day. The search was the
          first thing on the page and took up most of a screen, so the page
          opened on the thing nobody came for. Folded shut, it is one line.

          Left as a details rather than a tab so a search in progress is
          never thrown away by clicking somewhere else. */}
      <details id="find" className="scroll-mt-6 rounded-2xl border border-border bg-surface p-4">
        <summary className="cursor-pointer text-sm font-bold text-foreground">
          Find more businesses
          <span className="ml-2 text-xs font-medium text-muted">
            search a trade and an area
          </span>
        </summary>
        <div className="mt-4">
          {/* The same job the scheduler runs each morning, on demand.
              First thing in the panel because when a list is empty this
              is the answer, and typing a trade and a town is the slow
              way to get to it. */}
          <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-background p-4">
            <button
              type="button"
              onClick={findNow}
              disabled={finding}
              className="brand-gradient-bg rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {finding ? "Looking…" : `Find more in the ${REGION_INFO[region].label} now`}
            </button>
            <span className="text-xs text-muted">
              Runs today&apos;s round of searches straight away instead of waiting for 6:17.
              Press it again to look at other places.
            </span>
            {findNote && (
              <span className="w-full text-xs font-semibold text-foreground">{findNote}</span>
            )}
          </div>
      <form onSubmit={search} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="prospect-query" className="mb-1.5 block text-sm text-muted">
            Find more — trade and place
          </label>
          <input
            id="prospect-query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              region === "us" ? "car detailing in Katy" : "car detailing in Romford"
            }
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-brand-pink"
          />
        </div>
        <button
          type="submit"
          disabled={searching}
          className="brand-gradient-bg rounded-xl px-6 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          {searching ? "Searching…" : "Find"}
        </button>
      </form>

      {/* Always on. It used to be hidden unless an industry was picked, which
          made "All industries" the one view you could not search from. */}
      <div className="mt-4 rounded-xl border border-border bg-surface p-4">
        <label htmlFor="prospect-town" className="mb-1.5 block text-xs text-muted">
          Town or area to search in
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <input
            id="prospect-town"
            value={town}
            onChange={(e) => setTown(e.target.value)}
            placeholder={region === "us" ? "Katy" : "Romford"}
            className="w-full max-w-xs rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-brand-pink"
          />
          {/* A whole city, for when you want to cast wider than the
              suburbs below. It fills the box rather than searching on its
              own, so the trade is still chosen the same way. */}
          <select
            value={bigPlaces.includes(town.trim()) ? town.trim() : ""}
            onChange={(e) => e.target.value && setTown(e.target.value)}
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted outline-none focus:border-brand-pink"
            aria-label="Pick a city"
          >
            <option value="">{`Or pick a ${REGION_INFO[region].areaWord}…`}</option>
            {bigPlaces.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        {bigPlaces.includes(town.trim()) && (
          <p className="mt-2 text-xs text-muted">
            A whole city mostly returns the big operators who already have an agency. If it comes
            back thin, try a suburb of it below.
          </p>
        )}

        {/*
          Typing a town every time means thinking of one every time, and the
          ones that come to mind are the big names — which are precisely the
          searches that return four-hundred-review operators. These are
          suburbs, closest first. The box above still takes anything.
        */}
        <div className="mt-3 flex flex-col gap-2">
          {groups.map((group) => (
            <div key={group.name} className="flex flex-wrap items-center gap-1.5">
              <span
                title={group.note}
                className="mr-1 w-full text-[11px] uppercase tracking-wide text-muted sm:w-auto"
              >
                {group.name}
              </span>
              {group.areas.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => setTown(area)}
                  className={`rounded-md border px-2 py-0.5 text-[11px] ${
                    town === area
                      ? "border-brand-pink text-foreground"
                      : "border-border text-muted hover:text-foreground"
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs font-semibold text-foreground">
          {town.trim() ? `Search ${town.trim()} for:` : "Pick an area, then a trade:"}
        </p>
        {!industry && (
          <p className="mt-1 text-xs text-muted">
            Every trade we cover. Each one is a separate Google search, so pick the one you
            actually want rather than working along the row.
          </p>
        )}
        {!industry &&
          allTrades().map((group) => (
            <div key={group.industry} className="mt-3">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                {group.industry}
              </span>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {group.trades.map((trade) => (
                  <button
                    key={`${group.industry}-${trade}`}
                    type="button"
                    disabled={!town.trim() || searching}
                    onClick={() =>
                      search(undefined, `${tradeName(trade, region)} in ${town.trim()}`)
                    }
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-muted hover:border-brand-pink hover:text-foreground disabled:opacity-40"
                  >
                    {tradeName(trade, region)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        {industry && (
          <div className="mt-2 flex flex-wrap gap-2">
            {tradesFor(industry).map((trade) => (
              <button
                key={trade}
                type="button"
                disabled={!town.trim() || searching}
                onClick={() => search(undefined, `${tradeName(trade, region)} in ${town.trim()}`)}
                className="rounded-full border border-border px-3 py-1.5 text-xs text-muted hover:border-brand-pink hover:text-foreground disabled:opacity-40"
              >
                {tradeName(trade, region)}
              </button>
            ))}
          </div>
        )}
        {!town.trim() && (
          <p className="mt-2 text-xs text-muted">
            Pick an area first. A suburb finds smaller operators than &ldquo;London&rdquo; does —
            searching a whole city mostly returns the big firms who don&apos;t need us.
          </p>
        )}
      </div>

        </div>
      </details>

      {/* The two lists. Everything found by a search starts on the left; the
          moment it is emailed or rung it moves to the right, so the left is
          always and only the people still waiting to be approached. */}
      <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-border pt-6">
        {([
          { value: "not-contacted", label: "To contact", count: counts?.notContacted },
          { value: "contacted", label: "Contacted", count: counts?.contacted },
          // Its own list on purpose. A business sent a page built out of
          // their own site is a different conversation from the rest of
          // Contacted, and the ones who opened it are the best calls of
          // the day. Among six hundred rows nobody ever finds them.
          { value: "previews", label: "Sites we rebuilt", count: undefined },
          { value: "all", label: "Everyone", count: undefined },
        ] as const).map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setContact(tab.value)}
            className={`rounded-lg border px-4 py-2 text-sm font-bold ${
              contact === tab.value
                ? "border-brand-pink bg-brand-pink/10 text-foreground"
                : "border-border text-muted hover:text-foreground"
            }`}
          >
            {tab.label}
            {typeof tab.count === "number" && (
              <span className="ml-2 font-semibold text-muted">{tab.count}</span>
            )}
          </button>
        ))}
        {moved && <span className="text-xs font-bold text-emerald-500">{moved}</span>}
      </div>

      {/* What the colours mean. Folded away because it is a thing you read
          once on your first morning and never again, and six lines of key
          above the work is six lines between somebody and the work. */}
      <details className="mt-3">
        <summary className="cursor-pointer text-[11px] font-semibold text-muted hover:text-foreground">
          What the colours down the side mean
        </summary>
        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-[11px] text-muted">
        <span className="border-l-4 border-l-emerald-500 pl-2">
          <b className="text-foreground">Green</b> — email sent, nothing else yet
        </span>
        <span className="border-l-4 border-l-amber-500 pl-2">
          <b className="text-foreground">Amber</b> — rung, no answer or called back
        </span>
        <span className="border-l-4 border-l-sky-500 pl-2">
          <b className="text-foreground">Blue</b> — they replied, or marked interested
        </span>
        <span className="border-l-4 border-l-violet-500 pl-2">
          <b className="text-foreground">Purple</b> — a customer
        </span>
        <span className="border-l-4 border-l-red-500/70 pl-2">
          <b className="text-foreground">Red</b> — unsubscribed, do not contact
        </span>
          <span className="border-l-4 border-l-border pl-2">
            <b className="text-foreground">Grey</b> — not interested
          </span>
          <span className="border-l-4 border-l-amber-500 pl-2">
            <b className="text-foreground">Amber edge</b> — their email address bounces
          </span>
        </p>
      </details>

      {searchNote && (
        <p className="mt-3 rounded-xl border border-border bg-surface px-4 py-3 text-xs font-semibold text-foreground">
          {searchNote}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="f-reviews" className="mb-1.5 block text-xs text-muted">
            Max reviews
          </label>
          {/*
            A free number box let "02" be typed, which filters to businesses
            with two reviews or fewer and returns an empty page that looks
            broken rather than filtered. Fixed values can't be typed wrong.
          */}
          <select
            id="f-reviews"
            value={maxReviews}
            onChange={(e) => setMaxReviews(Number(e.target.value))}
            className="w-32 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-brand-pink"
          >
            <option value={10}>Under 10</option>
            <option value={25}>Under 25</option>
            <option value={50}>Under 50</option>
            <option value={100}>Under 100</option>
            <option value={200}>Under 200</option>
            <option value={500}>Any</option>
          </select>
        </div>
        <div>
          <label htmlFor="f-rating" className="mb-1.5 block text-xs text-muted">
            Min stars
          </label>
          <select
            id="f-rating"
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            className="w-32 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-brand-pink"
          >
            <option value={0}>Any</option>
            <option value={3}>3.0+</option>
            <option value={4}>4.0+</option>
            <option value={4.5}>4.5+</option>
          </select>
        </div>
        <div>
          {/* The industry filter used to be two rows of chips above the
              search. It filters the list, not the search, so it belongs
              here with the other things that filter the list. */}
          <label htmlFor="f-industry" className="mb-1.5 block text-xs text-muted">
            Industry
          </label>
          <select
            id="f-industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-44 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-brand-pink"
          >
            <option value="">All industries</option>
            {industries.map((i) => (
              <option key={i.slug} value={i.slug}>
                {i.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          {/* Was seven buttons across the page. A dropdown says the same
              thing in one control and leaves room for the work. */}
          <label htmlFor="f-status" className="mb-1.5 block text-xs text-muted">
            Status
          </label>
          <select
            id="f-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-44 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-brand-pink"
          >
            {FILTERS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-town" className="mb-1.5 block text-xs text-muted">
            Town
          </label>
          <select
            id="f-town"
            value={townFilter}
            onChange={(e) => setTownFilter(e.target.value)}
            className="w-40 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-brand-pink"
          >
            <option value="">Everywhere</option>
            {towns.map((t) => (
              <option key={t.town} value={t.town}>
                {t.town} ({t.n})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-order" className="mb-1.5 block text-xs text-muted">
            Order
          </label>
          <select
            id="f-order"
            value={sort}
            onChange={(e) => setSort(e.target.value as "default" | "worst-site")}
            className="w-44 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-brand-pink"
          >
            <option value="default">By status</option>
            <option value="worst-site">Worst site first</option>
          </select>
        </div>
      </div>

      {/* The jobs that act on the whole list rather than on one business.
          Folded away: they are run occasionally and by one person, and
          every one of them sitting in the toolbar made the page look like
          a control panel rather than a call list. */}
      <details className="mt-3">
        <summary className="cursor-pointer text-[11px] font-semibold text-muted hover:text-foreground">
          Tools for the whole list
        </summary>
        <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => scanAll()}
          disabled={scanAllState.running}
          className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-muted hover:text-foreground disabled:opacity-50"
        >
          {scanAllState.running ? `Scanning… ${scanAllState.done}` : "Scan all sites"}
        </button>
        <button
          type="button"
          onClick={() => scanAll(true)}
          disabled={scanAllState.running}
          className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-muted hover:text-foreground disabled:opacity-50"
          title="Scans again every business that came back with no score or no email address"
        >
          Retry the empty ones
        </button>
        <button
          type="button"
          onClick={findListings}
          disabled={scanAllState.running}
          className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-muted hover:text-foreground disabled:opacity-50"
          title="Asks Google for the phone number and website of companies found on the register"
        >
          Find their numbers
        </button>
        <button
          type="button"
          onClick={removeRegisterAdds}
          className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-muted hover:border-red-500/50 hover:text-foreground"
          title="Removes every company added from the Companies House register. Businesses found through Google are untouched."
        >
          Remove register adds
        </button>
        </div>
      </details>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-muted hover:text-foreground disabled:opacity-50"
        >
          {loading ? "…" : "Refresh"}
        </button>
      </div>

      {error && (
        <p className="mt-5 rounded-xl border border-red-500/40 bg-red-500/5 px-4 py-3 text-sm text-foreground">
          {error}
        </p>
      )}

      {/* Why the list can look empty when the database is not.
          Everything moves to Contacted the moment it is emailed, and the
          daily job emails without being asked, so this tab drains on its
          own overnight. A page that just shows one row and says nothing
          reads as broken rather than as working. */}
      {loaded && !error && prospects.length === 0 && (
        <p className="mt-6 rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-muted">
          {contact === "not-contacted" && (counts?.contacted ?? 0) > 0 ? (
            <>
              Nobody left to approach. All {counts?.contacted} businesses found so far have been
              emailed or rung, so they are on the <b className="text-foreground">Contacted</b> tab.
              More are found and scanned automatically at 6:17 each morning, and the first emails
              go at 10:15. You can also search a trade and a town above to add some now.
            </>
          ) : (
            <>
              Nothing here yet. Businesses are found automatically at 6:17 each morning, one trade
              a day. You can also search a trade and a town above to add some now — try a suburb
              rather than &ldquo;London&rdquo;, it surfaces the smaller operators.
            </>
          )}
        </p>
      )}

      {/* The same point when the tab is nearly empty rather than empty,
          which is the state that actually confuses: one row on screen and
          no explanation for where the rest went. */}
      {loaded && !error && contact === "not-contacted" && prospects.length > 0 &&
        prospects.length <= 3 && (counts?.contacted ?? 0) > 0 && (
          <p className="mt-6 rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-muted">
            Only {prospects.length} left to approach. The other {counts?.contacted} have already
            been emailed or rung and are on the <b className="text-foreground">Contacted</b> tab.
            This list refills on its own at 6:17 each morning.
          </p>
        )}

      {/* Pick the job on the left, do it on the right.
          Four slices of the same list rather than one list with everything
          in it. "Ring today" is the morning's work, the two website tabs
          are the two different conversations, and Everyone is there so
          nothing is ever actually hidden.

          A column rather than a row of tabs, at Walid's ask. It is the
          better shape for the job as well: the counts sit under each other
          where they can be compared, the labels have room for the line
          saying what each one is for, and the column stays on screen while
          somebody scrolls two hundred businesses — a tab row at the top is
          a tab row you have to scroll back up to.

          Below lg it goes back to a row above the list, because a phone
          that spends a third of its screen on navigation is a phone
          showing you less of the work. */}
      {loaded && !error && prospects.length > 0 && (
        <div id="list" className="mt-8 scroll-mt-6 border-t border-border pt-6 lg:flex lg:gap-8">
          <nav className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:w-60 lg:shrink-0 lg:flex-col lg:self-start lg:overflow-visible lg:pb-0 lg:sticky lg:top-6 [&::-webkit-scrollbar]:hidden">
            {([
              { value: "warm", label: "Call these first", n: warm.length, hint: "They have opened the website we built them. Warmest calls on the list." },
              { value: "today", label: "Ring today", n: ringToday.length, hint: "Callbacks due and the strongest reasons" },
              { value: "no-site", label: "No website", n: noSite.length, hint: "Nothing to criticise, something to build" },
              { value: "has-site", label: "Has a website", n: withSite.length, hint: "Open with what is wrong with it" },
              { value: "no-answer", label: "No answer", n: noAnswer.length, hint: "Rung, nobody picked up. Try these again." },
              { value: "called", label: "Already spoken to", n: called.length, hint: "Rung and dealt with, and what was said" },
              { value: "all", label: "Everyone", n: prospects.length, hint: "The whole list, in order" },
            ] as const).map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => {
                  setView(t.value);
                  setHandled([]);
                }}
                title={t.hint}
                aria-current={view === t.value ? "true" : undefined}
                className={`shrink-0 rounded-xl border px-4 py-2.5 text-left transition lg:w-full ${
                  view === t.value
                    ? "border-brand-pink bg-brand-pink/10"
                    : "border-border hover:border-brand-pink/40"
                }`}
              >
                <span className="flex items-baseline gap-2">
                  <span
                    className={`text-sm font-bold ${
                      view === t.value ? "text-foreground" : "text-muted"
                    }`}
                  >
                    {t.label}
                  </span>
                  <span className="text-sm font-bold tabular-nums text-brand-pink lg:ml-auto">
                    {t.n}
                  </span>
                </span>
                {/* Only on the wide layout. In a row it would make every
                    button three lines tall for no gain. */}
                <span className="mt-0.5 hidden text-[11px] leading-snug text-muted lg:block">
                  {t.hint}
                </span>
              </button>
            ))}
          </nav>

          {/* min-w-0 so a long business name cannot push the column off
              the side of the screen. */}
          <div className="min-w-0 flex-1">

        {/* List, or one at a time. Only drawn when there is something in
            the tab: a switch over an empty list is a switch between two
            views of nothing. */}
        {inView.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <div className="flex rounded-xl border border-border p-1">
              {([false, true] as const).map((want) => (
                <button
                  key={String(want)}
                  type="button"
                  onClick={() => {
                    setSolo(want);
                    if (want) setHandled([]);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    solo === want
                      ? "bg-brand-pink text-white"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {want ? "One at a time" : "The list"}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-muted">
              {solo
                ? "One business, call it, write it up, next one loads."
                : `${inView.length} in this tab.`}
            </p>
          </div>
        )}

        {solo && inView.length > 0 && (
          one ? (
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-pink/30 bg-brand-pink/5 px-4 py-3">
                <div>
                  <p className="text-sm font-bold text-foreground">
                    Business {atNumber} of {inView.length}
                  </p>
                  <p className="text-[11px] text-muted">
                    {left.length - 1 > 0
                      ? `${left.length - 1} more after this one`
                      : "Last one in this tab"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {handled.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setHandled((was) => was.slice(0, -1))}
                      className="rounded-lg border border-border px-3 py-2 text-xs font-bold text-muted transition hover:text-foreground"
                    >
                      Back
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => done(one.id)}
                    className="rounded-lg bg-brand-pink px-4 py-2 text-xs font-bold text-white transition hover:opacity-90"
                  >
                    Next business →
                  </button>
                </div>
              </div>

              {/* Keyed on the id so the card is built fresh for each
                  business: without it React keeps the notes box, the
                  open script and the half-filled write-up from the last
                  one and shows them against the next name. */}
              <Row
                key={one.id}
                p={one}
                startOpen
                busy={busy[one.id]}
                onSave={save}
                onScan={scan}
                onContacted={markContacted}
                // Written up, so it is finished: the next business is
                // on the screen by the time they look up.
                onLogged={() => {
                  done(one.id);
                  load();
                }}
                onDelete={setDeleted}
                canDial={canDial}
                callerName={callerName}
              />
            </div>
          ) : (
            <div className="rounded-xl border border-border px-4 py-8 text-center">
              <p className="text-sm font-bold text-foreground">
                That is every business in this tab.
              </p>
              <p className="mt-1 text-xs text-muted">
                {inView.length} gone through. Pick another tab, or find more.
              </p>
              <button
                type="button"
                onClick={() => setHandled([])}
                className="mt-4 rounded-lg border border-border px-4 py-2 text-xs font-bold transition hover:border-brand-pink/40"
              >
                Go through them again
              </button>
            </div>
          )
        )}

        {!solo && view === "warm" && prospects.length > 0 && (
          <Section
            title={`Call these first (${warm.length})`}
            note={
              warm.length === 0
                ? "Nobody has opened a preview yet. These appear here as soon as somebody does."
                : "They have opened the website we built them. Ask what they thought of it — do not sell."
            }
          >
            {warm.map((p) => (
              <Row
                key={p.id}
                p={p}
                busy={busy[p.id]}
                onSave={save}
                onScan={scan}
                onContacted={markContacted}
                onLogged={load}
                onDelete={setDeleted}
                canDial={canDial}
                callerName={callerName}
              />
            ))}
          </Section>
        )}

        {!solo && view === "no-answer" && prospects.length > 0 && (
          <Section
            title={`No answer (${noAnswer.length})`}
            note={
              noAnswer.length === 0
                ? "Nobody on this list has been rung without an answer."
                : "Rung once, nobody picked up. Try a different time of day from the last attempt."
            }
          >
            {noAnswer.map((p) => (
              <Row
                key={p.id}
                p={p}
                busy={busy[p.id]}
                onSave={save}
                onScan={scan}
                onContacted={markContacted}
                onLogged={load}
                onDelete={setDeleted}
                canDial={canDial}
                callerName={callerName}
              />
            ))}
          </Section>
        )}

        {!solo && view === "called" && prospects.length > 0 && (
          <Section
            title={`Already spoken to (${called.length})`}
            note={
              called.length === 0
                ? "Nobody here has been spoken to yet."
                : "What was said, and what was agreed. Open one to read the notes."
            }
          >
            {called.map((p) => (
              <Row
                key={p.id}
                p={p}
                busy={busy[p.id]}
                onSave={save}
                onScan={scan}
                onContacted={markContacted}
                onLogged={load}
                onDelete={setDeleted}
                canDial={canDial}
                callerName={callerName}
              />
            ))}
          </Section>
        )}

        {!solo && view === "today" && prospects.length > 0 && (
          <Section
            title={`Ring today (${ringToday.length})`}
            note={
              ringToday.length === 0
                ? "Nothing urgent. Pick one of the other tabs and work down it."
                : "Callbacks you promised first, then the businesses with the most wrong."
            }
          >
            {ringToday.map((p) => (
              <Row
                key={p.id}
                p={p}
                busy={busy[p.id]}
                onSave={save}
                onScan={scan}
                onContacted={markContacted}
                onLogged={load}
                onDelete={setDeleted}
                canDial={canDial}
                callerName={callerName}
              />
            ))}
          </Section>
        )}

        {!solo && (view === "no-site" || view === "all") && noSite.length > 0 && (
          <Section
            title={`No website at all — ring these first (${noSite.length})`}
            note="Nothing to criticise, just something to build."
          >
            {noSite.map((p) => (
              <Row
                key={p.id}
                p={p}
                busy={busy[p.id]}
                onSave={save}
                onScan={scan}
                onContacted={markContacted}
                onLogged={load}
                onDelete={setDeleted}
                canDial={canDial}
              />
            ))}
          </Section>
        )}

        {!solo && (view === "has-site" || view === "all") && withSite.length > 0 && (
          <Section
            title={`Has a website (${withSite.length})`}
            note="Fewest reviews first. Press Scan to score their site."
          >
            {withSite.map((p) => (
              <Row
                key={p.id}
                p={p}
                busy={busy[p.id]}
                onSave={save}
                onScan={scan}
                onContacted={markContacted}
                onLogged={load}
                onDelete={setDeleted}
                canDial={canDial}
              />
            ))}
          </Section>
        )}
          </div>
        </div>
      )}

    </div>
  );
}

function Section({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <p className="mt-1 text-xs text-muted">{note}</p>
      <ul className="mt-4 flex flex-col gap-2">{children}</ul>
    </section>
  );
}

/** One label and one value on the profile panel. */
function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="min-w-[5.5rem] font-semibold text-muted">{label}</span>
      <span className="truncate text-foreground" title={value}>
        {value}
      </span>
    </div>
  );
}

function Row({
  p,
  busy,
  onSave,
  onScan,
  onContacted,
  onLogged,
  onDelete,
  canDial,
  callerName = "",
  startOpen = false,
}: {
  canDial?: boolean;
  /**
   * Drawn already open. One-at-a-time mode shows a single business and
   * nothing else, so making somebody press the name first would be a
   * click that reveals what the screen is already for.
   */
  startOpen?: boolean;
  /** Whoever is signed in, so the script says their name. */
  callerName?: string;
  p: Prospect;
  busy?: Busy;
  onSave: (id: number, changes: { status?: ProspectStatus; notes?: string; email?: string }) => void;
  onScan: (p: Prospect) => void;
  onContacted: (id: number, name: string) => void;
  onLogged: () => void;
  onDelete: (id: number, deleted: boolean) => void;
}) {
  const [open, setOpen] = useState(startOpen);
  const [dialState, setDialState] = useState<"idle" | "ringing" | "failed">("idle");
  // What to say, on the row rather than a page away. Opens by itself
  // when a call is placed: that is the one moment it is wanted and the
  // one moment nobody has a spare hand to go looking for it.
  const [script, setScript] = useState(false);
  const [notes, setNotes] = useState(p.notes);
  const [copied, setCopied] = useState("");
  // Fixed at mount. Worked out fresh on every render it would move under
  // somebody mid-scroll, and "rung today" would flip to "rung yesterday"
  // while they were looking at it.
  const [now] = useState(() => Date.now());
  const plan = planCall(p, now);
  // Which draft is in the box as well as what is in it. A cold opener and
  // an email to somebody you have just spoken to are different things: the
  // cold one starts a sequence of three and the other must not, and the box
  // has to know which it is holding to say the right thing and send it the
  // right way.
  const [compose, setCompose] = useState<{
    subject: string;
    body: string;
    kind: "cold" | TemplateKey;
  } | null>(null);
  // When Call was last pressed on this row, so the script can show a clock
  // and the email box can offer the after-a-call wording first.
  const [ringingSince, setRingingSince] = useState<number | null>(null);
  // Whether the day 3 and day 5 emails carry on after sending one of these
  // by hand. His call, not ours: a sequence already running is work already
  // started, and ringing somebody is not a reason to throw it away.
  const [keepSequence, setKeepSequence] = useState(false);
  // The number this call will show on their phone, straight from the
  // phone system rather than from what we meant to happen.
  const [shownAs, setShownAs] = useState("");
  const [callerIdNote, setCallerIdNote] = useState("");
  // What the row knows about the sequence after an action on this page, so a
  // send or a stop shows immediately rather than on the next load.
  const [seq, setSeq] = useState<"unchanged" | "started" | "stopped">("unchanged");
  const [profile, setProfile] = useState(false);
  const [history, setHistory] = useState<SentEmail[] | null>(null);
  const [calls, setCalls] = useState<
    {
      outcome: CallOutcome;
      notes: string;
      minutes: number | null;
      caller: string;
      shownAs: string;
      calledAt: string;
    }[]
  | null>(null);
  const [openEmail, setOpenEmail] = useState<number | null>(null);
  const [typingEmail, setTypingEmail] = useState<string | null>(null);
  const [callForm, setCallForm] = useState<{
    outcome: CallOutcome;
    notes: string;
    minutes: string;
    callbackAt: string;
    /** Required with the date, for the outcome that means they asked
     *  to be rung back. A day on its own gets missed. */
    callbackTime: string;
  } | null>(null);
  const [loggingCall, setLoggingCall] = useState(false);
  // Why the last attempt to save a call did not save. It used to fail
  // silently: a bad save left the form open with no message, which
  // reads exactly like a button that does nothing.
  const [callError, setCallError] = useState("");
  const [speed, setSpeed] = useState<Speed | null>(null);
  const [speedState, setSpeedState] = useState<"idle" | "running" | "failed">("idle");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState("");
  const [sendError, setSendError] = useState("");

  /** Copies a piece of the draft and says so, optionally opening webmail in a
   *  new tab so the paste has somewhere to land. */
  async function take(label: string, text: string, openWebmail = false) {
    if (openWebmail) {
      // Opened before the await so it counts as part of the click and does not
      // get caught by the popup blocker.
      window.open(WEBMAIL_URL, "_blank", "noopener,noreferrer");
    }
    const ok = await copyText(text);
    setCopied(ok ? label : "copy failed");
    window.setTimeout(() => setCopied(""), 2500);
  }

  /** Everything already sent to them, loaded when the profile is opened
   *  rather than with the list: thirty rows of email bodies is a lot to carry
   *  for a panel that is usually closed. */
  async function openProfile() {
    const next = !profile;
    setProfile(next);
    if (!next || history) return;
    try {
      const [emails, phoned] = await Promise.all([
        fetch(`/api/admin/prospects/email?id=${p.id}`).then((r) => r.json()).catch(() => null),
        fetch(`/api/admin/prospects/call?id=${p.id}`).then((r) => r.json()).catch(() => null),
      ]);
      setHistory(emails?.sent ?? []);
      setCalls(phoned?.calls ?? []);
    } catch {
      setHistory([]);
      setCalls([]);
    }
  }

  /**
   * Google's own speed measurement for this business's site.
   *
   * On a button rather than part of the scan: a call is a real browser
   * loading the page somewhere, which takes the better part of half a
   * minute. Worth it for one business you are about to ring, hopeless
   * across a list of forty.
   */
  async function checkSpeed() {
    if (!p.website || speedState === "running") return;
    setSpeedState("running");
    try {
      const res = await fetch(`/api/admin/pagespeed?url=${encodeURIComponent(p.website)}`);
      const data = await res.json();
      if (!res.ok) {
        setSpeedState("failed");
        return;
      }
      setSpeed(data as Speed);
      setSpeedState("idle");
    } catch {
      setSpeedState("failed");
    }
  }

  /** Writes the call down and moves the row on, so nobody rings them again
   *  tomorrow not knowing. */
  async function saveCall() {
    if (!callForm || loggingCall) return;

    // Checked before the request so the answer is instant, and checked
    // again on the server because this is only the polite half.
    const wrong =
      noteProblem(callForm.notes) ??
      callbackProblem(callForm.outcome, {
        date: callForm.callbackAt,
        time: callForm.callbackTime,
      });
    if (wrong) {
      setCallError(wrong);
      return;
    }

    setLoggingCall(true);
    setCallError("");
    try {
      const res = await fetch("/api/admin/prospects/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: p.id,
          ...callForm,
          callbackDate: callForm.callbackAt,
          minutes: Number(callForm.minutes) || 0,
        }),
      });
      if (res.ok) {
        setCallForm(null);
        onLogged();
        return;
      }
      const body = (await res.json().catch(() => null)) as { message?: string } | null;
      setCallError(body?.message ?? "That did not save. Try again in a moment.");
    } catch {
      // Left open with what was typed still in it, so nothing is lost.
      setCallError("Could not reach the server. Nothing has been saved.");
    } finally {
      setLoggingCall(false);
    }
  }

  /** Calls off the day 3 and day 5 emails for this one business. */
  async function stopFollowUps() {
    setSeq("stopped");
    await fetch("/api/admin/prospects/email", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: p.id, action: "stop" }),
    }).catch(() => null);
  }

  /** The drafts this row can put in the box: the cold opener, and the three
   *  for somebody already spoken to. Worked out here so the picker and the
   *  Write email button cannot disagree about what a template says. */
  const templates = callTemplates(p, callerName, p.unsubscribeUrl);

  /** Is there a three-email sequence still running on this business? Only
   *  then is there anything to ask about carrying on with. */
  const sequenceLive =
    (seq === "started" || Boolean(p.sequenceStartedAt)) &&
    seq !== "stopped" &&
    !p.sequenceStoppedAt &&
    !p.repliedAt &&
    !p.unsubscribedAt;

  /** Puts one of them in the box, keeping nothing the person had typed —
   *  pressing a different template means they want that one, not a merge. */
  function pick(kind: "cold" | TemplateKey) {
    if (kind === "cold") {
      setCompose({ ...buildDraft(1, p, p.unsubscribeUrl), kind: "cold" });
      return;
    }
    const t = templates.find((x) => x.key === kind);
    if (t) setCompose({ subject: t.subject, body: t.body, kind });
  }

  /** Sends the draft through the site's own mail server, so this works from
   *  any device signed into the admin page with no mail client set up. */
  async function send() {
    if (!compose || sending) return;
    setSending(true);
    setSendError("");
    try {
      const res = await fetch("/api/admin/prospects/email", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          id: p.id,
          subject: compose.subject,
          body: compose.body,
          // Anything but the cold opener is a one-off after a conversation,
          // and must not start the three-email sequence.
          afterCall: compose.kind !== "cold",
          // Ticked, the day 3 and day 5 emails carry on as they were.
          keepSequence,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | {
            sent?: boolean;
            recipient?: string;
            filedInSent?: boolean;
            message?: string;
            error?: string;
          }
        | null;
      if (!res.ok || !data?.sent) {
        setSendError(data?.message ?? data?.error ?? "Could not send it.");
        return;
      }
      setSent(
        data.filedInSent === false
          ? `Sent to ${data.recipient ?? p.email} — but no copy went in your Sent folder`
          : `Sent to ${data.recipient ?? p.email}`,
      );
      setSeq("started");
      setCompose(null);
      onContacted(p.id, p.name);
    } catch {
      setSendError("Could not reach the server.");
    } finally {
      setSending(false);
    }
  }

  return (
    <li className={`rounded-xl border border-border bg-surface px-4 py-3 ${edge(p)}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        {/* Their profile, which is where the call script lives. The name is
            the thing anybody clicks when they want to know more about a
            row, so it is the link rather than a separate button. */}
        <Link
          href={`/admin/prospects/${p.id}`}
          className="font-semibold text-foreground hover:underline"
        >
          {p.name}
        </Link>
        <span className="flex items-center gap-2 text-xs text-muted">
          {plan.urgency !== "when-you-can" && (
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                plan.urgency === "today"
                  ? "border-red-500/50 text-red-600 dark:text-red-400"
                  : plan.urgency === "this-week"
                    ? "border-amber-500/50 text-amber-600 dark:text-amber-400"
                    : "border-border text-muted"
              }`}
            >
              {URGENCY_WORD[plan.urgency]}
            </span>
          )}
          {p.reviews === 1 ? "1 review" : `${p.reviews} reviews`}
          {p.rating !== null && ` · ${p.rating.toFixed(1)}★`}
        </span>
      </div>

      {/* What to say, and why they are on the list. Both are already in
          what the scan found — the only thing missing was putting them in
          front of whoever is holding the phone. */}
      {plan.opener && (
        <p className="mt-2 rounded-lg border border-border bg-background px-3 py-2 text-xs leading-relaxed text-foreground">
          <span className="font-semibold text-muted">Open with: </span>
          &ldquo;{plan.opener}&rdquo;
        </p>
      )}

      {plan.reasons.length > 0 && (
        <ul className="mt-1.5 flex flex-col gap-0.5">
          {plan.reasons.slice(0, 3).map((reason) => (
            <li key={reason} className="text-[11px] leading-relaxed text-muted">
              · {reason}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
        {p.phone && (
          <a
            href={`tel:${p.phone.replace(/\s+/g, "")}`}
            className="font-semibold text-foreground underline"
          >
            {p.phone}
          </a>
        )}

        {/* Rings your own handset first, then them. Only drawn when the
            phone system is connected and you have an extension — a Call
            button that cannot call is worse than no button. The tel:
            link above stays either way, because it is what works on a
            phone and costs nothing. */}
        {/* The script, beside the button that starts the call. */}
        {p.phone && !p.phoneDeadAt && (
          <CallScriptPanel
            script={callScript(p, p.emailCount, callerName)}
            open={script}
            onToggle={() => setScript((was) => !was)}
            ringingSince={ringingSince}
          />
        )}

        {/* Whether a page was built for them out of their own site, and
            whether they have looked at it. Out here rather than beside
            the email, where the first version put it: that block only
            renders for a business that has an email address, so a
            preview sent to anybody else was invisible. */}
        <PreviewBadge prospect={p} />

        {/* A number somebody has already rung and found dead does not
            get a Call button. Same reasoning as the bounced address
            above: a button that cannot work is an invitation to waste
            the same thirty seconds the last person wasted. */}
        {p.phone && p.phoneDeadAt && (
          <span
            className="rounded-lg border border-amber-500/40 px-2.5 py-1 font-semibold text-muted"
            title={p.phoneDeadReason || "Somebody rang this and it did not work"}
          >
            number doesn&apos;t work
          </span>
        )}
        {p.phone && !p.phoneDeadAt && canDial && (
          <button
            type="button"
            onClick={async () => {
              setDialState("ringing");
              try {
                const res = await fetch("/api/admin/prospects/dial", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ id: p.id }),
                });
                // What number the business is about to see, said back
                // on the row. It is the one part of a call nobody here
                // can check by looking, and a US business seeing a
                // London number is a number that gets blocked.
                const dialed = (await res
                  .clone()
                  .json()
                  .catch(() => null)) as { shownAs?: string; callerIdNote?: string } | null;
                setShownAs(dialed?.shownAs ?? "");
                setCallerIdNote(dialed?.callerIdNote ?? "");
                setDialState(res.ok ? "ringing" : "failed");
                if (!res.ok) setTimeout(() => setDialState("idle"), 4000);
                else {
                  setTimeout(() => setDialState("idle"), 15000);
                  // The write-up box opens here, on the row you just
                  // rang from, rather than waiting for the phone system
                  // to tell us the call ended.
                  //
                  // It used to wait, and when the end-of-call webhook
                  // did not arrive — which is every call until that
                  // webhook is registered — nobody was ever asked
                  // anything. Pressing Call is a fact we already have,
                  // so the question gets asked from it. "No answer" is
                  // the starting outcome because that is what most
                  // calls are, and it is the honest default for one
                  // that has only just been placed.
                  setCallForm({ outcome: "no-answer", notes: "", minutes: "", callbackAt: "", callbackTime: "09:30" });
                  setScript(true);
                  // Starts the clock on the script. Five minutes is the
                  // limit and every minute of it is paid for, so the time
                  // is on screen rather than in somebody's head.
                  setRingingSince(Date.now());
                }
              } catch {
                setDialState("failed");
                setTimeout(() => setDialState("idle"), 4000);
              }
            }}
            disabled={dialState === "ringing"}
            className="rounded-lg border border-brand-pink px-2.5 py-1 font-semibold text-brand-pink disabled:opacity-60"
          >
            {dialState === "ringing"
              ? "Answer your phone…"
              : dialState === "failed"
                ? "Didn't connect"
                : "Call"}
          </button>
        )}
        {/* Said once the call is placed, because it is the one thing
            about a call nobody at this end can see. */}
        {shownAs && dialState !== "failed" && (
          <span className="text-[11px] text-muted" title="The number showing on their phone">
            they see{" "}
            <span className="font-semibold text-foreground">
              {shownAs === "by country" ? "a number for their country" : shownAs}
            </span>
          </span>
        )}
        {callerIdNote && (
          <span className="rounded-lg border border-amber-500/40 px-2.5 py-1 text-[11px] font-semibold text-amber-500">
            {callerIdNote}
          </span>
        )}
        {/*
          The site link sits right after the phone and is styled as something
          to press, because on a call the two things wanted in the first three
          seconds are the number and a look at their website. Buried in the
          grey line with the address it read as plain text and nobody clicked
          it.
        */}
        {p.website && (
          <a
            href={p.website}
            target="_blank"
            rel="noreferrer noopener"
            className="max-w-[18rem] truncate rounded-lg border border-border px-2.5 py-1 font-semibold text-foreground hover:border-brand-pink"
          >
            {p.website.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
          </a>
        )}
        {p.mapsUri && (
          <a
            href={p.mapsUri}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-lg border border-border px-2.5 py-1 font-semibold hover:border-brand-pink hover:text-foreground"
          >
            Maps ↗
          </a>
        )}
        {/* No address found. Often there is one on the site and the scanner
            could not see it — a page built in JavaScript, or a host that
            blocks us. Typing it in beats waiting for the scanner to improve,
            and a hand-typed address is never overwritten by a later scan. */}
        {!p.email &&
          (typingEmail === null ? (
            <button
              type="button"
              onClick={() => setTypingEmail("")}
              className="rounded-lg border border-border px-2.5 py-1 font-semibold hover:border-brand-pink hover:text-foreground"
              title="Type in the address from their website"
            >
              Add email
            </button>
          ) : (
            <span className="flex items-center gap-1.5">
              <input
                autoFocus
                value={typingEmail}
                onChange={(e) => setTypingEmail(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && typingEmail.includes("@")) {
                    onSave(p.id, { email: typingEmail.trim() });
                    setTypingEmail(null);
                  }
                  if (e.key === "Escape") setTypingEmail(null);
                }}
                placeholder={p.region === "us" ? "info@theirsite.com" : "info@theirsite.co.uk"}
                className="w-56 rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] text-foreground outline-none focus:border-brand-pink"
              />
              <button
                type="button"
                disabled={!typingEmail.includes("@")}
                onClick={() => {
                  onSave(p.id, { email: typingEmail.trim() });
                  setTypingEmail(null);
                }}
                className="rounded-lg border border-border px-2.5 py-1 font-semibold hover:border-brand-pink hover:text-foreground disabled:opacity-40"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setTypingEmail(null)}
                className="font-semibold text-muted hover:text-foreground"
              >
                Cancel
              </button>
            </span>
          ))}
        {p.email && (
          <>
            <button
              type="button"
              onClick={() => take("address copied", p.email)}
              className="max-w-[16rem] truncate font-semibold hover:text-foreground"
              title={`${p.email} — click to copy`}
            >
              {p.email}
            </button>
            {/* No offer to write to an address that has already bounced.
                The button was still there on a row whose own note said
                nothing sent to it arrives, which is an invitation to waste
                five minutes writing into a mailbox that is not there. */}
            {p.emailDeadAt ? (
              <span
                className="rounded-lg border border-amber-500/40 px-2.5 py-1 font-semibold text-muted"
                title={p.emailDeadReason || "This address bounced"}
              >
                bounces — ring instead
              </span>
            ) : (
              <button
                type="button"
                onClick={() =>
                  compose
                    ? setCompose(null)
                    : // Just rung them, or rung them before: what they are
                      // waiting for is what you promised on the phone, not
                      // a cold opener that reads as a mail-merge twenty
                      // seconds after speaking to a person.
                      pick(ringingSince || p.calledAt ? "as-promised" : "cold")
                }
                className="rounded-lg border border-border px-2.5 py-1 font-semibold hover:border-brand-pink hover:text-foreground"
                title="Write and send an email to them from here"
              >
                {compose ? "Close draft" : "Write email"}
              </button>
            )}
            {sent && <span className="font-semibold text-emerald-500">{sent}</span>}
            {!sent && p.emailedAt && (
              <span title={p.emailedAt}>emailed {p.emailedAt.slice(0, 10)}</span>
            )}

            {/* Where the three-email sequence has got to. All three send
                themselves now; the Write email button is for the one you
                want to word yourself rather than the normal route in. */}
            {p.unsubscribedAt ? (
              <span className="font-semibold text-red-500">unsubscribed</span>
            ) : p.repliedAt ? (
              <span className="font-semibold text-emerald-500">replied — follow-ups stopped</span>
            ) : seq === "stopped" || (seq === "unchanged" && p.sequenceStoppedAt) ? (
              <span title={p.sequenceStopReason}>
                follow-ups off{p.sequenceStopReason ? ` (${p.sequenceStopReason})` : ""}
              </span>
            ) : seq === "started" || p.sequenceStartedAt ? (
              <>
                <span className="font-semibold text-foreground">follow-ups on · day 3 + 5</span>
                <button
                  type="button"
                  onClick={stopFollowUps}
                  className="rounded-lg border border-border px-2.5 py-1 font-semibold hover:border-brand-pink hover:text-foreground"
                  title="Cancel the day 3 and day 5 emails for this business"
                >
                  Stop
                </button>
              </>
            ) : null}
            {copied && <span className="font-semibold text-brand-pink">{copied}</span>}
          </>
        )}
        {/* How this one came to be on the contacted list: an email, a status
            set by hand, or both. Without it the Contacted tab says that
            something happened but never what. */}
        <button
          type="button"
          onClick={() =>
            setCallForm(
              callForm
                ? null
                : {
                    outcome: "spoke",
                    notes: "",
                    minutes: "",
                    callbackAt: "",
                    callbackTime: "09:30",
                  },
            )
          }
          className="rounded-lg border border-border px-2.5 py-1 font-semibold hover:border-brand-pink hover:text-foreground"
          title="Write down what happened on the phone"
        >
          {callForm ? "Close" : "Log a call"}
        </button>
        {/* What happened last time, before you dial. The single most useful
            thing to know and it used to be buried in a notes box that the
            next call overwrote. */}
        {p.lastCall && (
          <span title={`Last call ${p.lastCall.at}`}>
            last call {p.lastCall.at.slice(5)} ·{" "}
            <span className="font-semibold text-foreground">
              {callLabel(p.lastCall.outcome)}
            </span>
          </span>
        )}
        {p.callbackAt && (
          <span
            className={`font-bold ${
              p.callbackAt.slice(0, 10) <= new Date().toISOString().slice(0, 10)
                ? "text-brand-pink"
                : "text-foreground"
            }`}
          >
            ring back {p.callbackAt.slice(0, 10)}
          </span>
        )}
        {p.calledAt && p.status !== "new" && (
          <span className="font-semibold text-foreground" title={p.calledAt}>
            {STATUS_LABEL[p.status]} · {p.calledAt.slice(0, 10)}
          </span>
        )}
        {p.category && <span>{p.category}</span>}
        {p.address && <span className="truncate">{p.address}</span>}
        {p.website &&
          (p.siteScore !== null ? (
            <>
              <span className={`font-bold ${tone(p.siteScore)}`}>site {p.siteScore.toFixed(1)}</span>
              {/* A scored row had no way to be scanned again, because the
                  button it would have used was replaced by the score. Fine
                  until the scanner improves — and then every row already in
                  the list is stuck with whatever the old one found, which is
                  how two businesses sat here with a score and no address. */}
              <button
                type="button"
                onClick={() => onScan(p)}
                disabled={busy?.scanning}
                className="rounded-lg border border-border px-2.5 py-1 font-semibold hover:border-brand-pink hover:text-foreground disabled:opacity-50"
                title="Scan the site again — score, findings and email address"
              >
                {busy?.scanning ? "Scanning…" : "Rescan"}
              </button>
              {busy?.scanError && <span>{busy.scanError}</span>}
            </>
          ) : busy?.scanError ? (
            <span>site {busy.scanError}</span>
          ) : (
            <button
              type="button"
              onClick={() => onScan(p)}
              disabled={busy?.scanning}
              className="rounded-lg border border-border px-2.5 py-1 font-semibold hover:text-foreground disabled:opacity-50"
            >
              {busy?.scanning ? "Scanning…" : "Scan"}
            </button>
          ))}
      </div>

      {callForm && (
        <div className="mt-3 flex flex-col gap-2 rounded-xl border border-border bg-background px-3 py-3">
          <div className="flex flex-wrap gap-1.5">
            {CALL_OUTCOMES.map((outcome) => (
              <button
                key={outcome}
                type="button"
                onClick={() => setCallForm({ ...callForm, outcome })}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                  callForm.outcome === outcome
                    ? "border-brand-pink text-foreground"
                    : "border-border text-muted hover:text-foreground"
                }`}
              >
                {CALL_LABEL[outcome]}
              </button>
            ))}
          </div>

          <textarea
            value={callForm.notes}
            onChange={(e) => {
              setCallForm({ ...callForm, notes: e.target.value });
              if (callError) setCallError("");
            }}
            rows={2}
            placeholder={
              callForm.outcome === "bad-number"
                ? "What the line did. Dead, unobtainable, rang out as a fax."
                : "What they said. Who you spoke to. Anything the next person needs."
            }
            className={`rounded-lg border bg-surface px-3 py-2 text-xs text-foreground outline-none focus:border-brand-pink ${
              callError ? "border-red-500" : "border-border"
            }`}
          />
          {callError && <p className="text-[11px] text-red-400">{callError}</p>}

          {/* Shown, not described. Beside the box rather than in it, so
              nobody saves the example by accident. */}
          <p className="text-[11px] leading-relaxed text-muted">
            {NOTE_RULE} Like this:{" "}
            <span className="italic text-foreground/70">
              &ldquo;{exampleNote(callForm.outcome)}&rdquo;
            </span>
          </p>

          <div className="flex flex-wrap items-end gap-3 text-[11px]">
            {/* Only for the outcome that means it, and then both
                halves of it: a day with no time gets missed. */}
            {callForm.outcome === "call-back" && (
              <>
                <label className="flex flex-col gap-1">
                  <span className="text-muted">Ring back on</span>
                  <input
                    type="date"
                    value={callForm.callbackAt}
                    onChange={(e) => setCallForm({ ...callForm, callbackAt: e.target.value })}
                    className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-foreground outline-none focus:border-brand-pink"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-muted">At</span>
                  <input
                    type="time"
                    value={callForm.callbackTime}
                    onChange={(e) => setCallForm({ ...callForm, callbackTime: e.target.value })}
                    className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-foreground outline-none focus:border-brand-pink"
                  />
                </label>
              </>
            )}
            <label className="flex flex-col gap-1">
              <span className="text-muted">Minutes</span>
              <input
                value={callForm.minutes}
                onChange={(e) => setCallForm({ ...callForm, minutes: e.target.value })}
                placeholder="5"
                className="w-16 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-foreground outline-none focus:border-brand-pink"
              />
            </label>
            <button
              type="button"
              onClick={saveCall}
              disabled={loggingCall}
              className="rounded-lg bg-brand-pink px-3 py-1.5 font-bold text-white disabled:opacity-50"
            >
              {loggingCall ? "Saving…" : "Save the call"}
            </button>
            <span className="text-muted">
              Every call needs a line about what happened. Saving also sets the status and stamps
              the date, so nobody rings them again tomorrow not knowing.
            </span>
          </div>
        </div>
      )}

      {/* What to do about this business, on the row.
          It used to live inside the profile panel, which meant the one line
          that answers "what now" was two clicks away on every single row.
          Nothing worth knowing should be behind a button. */}
      <p className="mt-2 text-xs font-semibold leading-relaxed text-foreground">
        {nextMove(p)}
        {p.emailCount > 0 && (
          <span className="ml-2 font-normal text-muted">
            {p.emailCount} email{p.emailCount === 1 ? "" : "s"} sent
          </span>
        )}
      </p>

      {/* What the scanner found, which is the reason to ring them. Shown
          before the status buttons because it is what you read out loud. */}
      {p.findings.length > 0 && (
        <ul className="mt-3 flex flex-col gap-1 rounded-xl border border-border bg-background px-3 py-2.5">
          {p.findings.map((f) => (
            <li key={f.label} className="text-[11px] leading-relaxed text-muted">
              <span className="font-semibold text-foreground">{f.label}</span>
              {f.why ? ` — ${f.why}` : ""}
            </li>
          ))}
        </ul>
      )}

      {/* The draft itself, on the page rather than in a mail client.
          Editable before it goes, because the whole point is that a person
          reads it first — and sent by the server, so it works from a phone
          with nothing set up on it. */}
      {compose && (
        <div className="mt-3 flex flex-col gap-2 rounded-xl border border-border bg-background px-3 py-3">
          <div className="text-[11px] font-semibold text-muted">
            To <span className="text-foreground">{p.email}</span> · from{" "}
            <span className="text-foreground">{siteConfig.email}</span>
          </div>

          {/* The four things this email can be. Pressing one replaces the
              draft, so the choice is made before typing rather than by
              editing a cold email into something else. */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "cold" as const, label: "Cold opener", when: "Never spoken to them" },
              ...templates.map((t) => ({ key: t.key, label: t.label, when: t.when })),
            ].map((choice) => (
              <button
                key={choice.key}
                type="button"
                onClick={() => pick(choice.key)}
                title={choice.when}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                  compose.kind === choice.key
                    ? "border-brand-pink bg-brand-pink/10 text-foreground"
                    : "border-border text-muted hover:border-brand-pink hover:text-foreground"
                }`}
              >
                {choice.label}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-muted">
            {compose.kind === "cold"
              ? "Never spoken to them."
              : templates.find((t) => t.key === compose.kind)?.when}
          </p>
          {/* Said here because pressing send does two things, and the second
              one happens days later when nobody is watching. Only true of
              the cold opener: the other three are one-offs on purpose. */}
          {compose.kind === "cold" ? (
            <>
              <div className="text-[11px] leading-relaxed text-muted">
                Sending this starts the sequence: a longer follow-up goes on day 3 and a last one
                on day 5, both with an unsubscribe link. They stop on their own the moment this
                business replies, unsubscribes, or you mark them interested, not interested or a
                customer.
              </div>
              <div className="text-[11px] leading-relaxed text-muted">
                You do not have to use this. The daily job sends a first email to anyone scanned,
                with findings and an address, who has not been written to. This is for the one you
                want to word yourself.
              </div>
            </>
          ) : (
            <>
              <div className="text-[11px] leading-relaxed text-muted">
                This one goes on its own. Read it before you send it and change anything that is
                not true of your call.
              </div>
              {/* Only asked where there is something to carry on with. A
                  sequence already running is work already started, and
                  ringing somebody is not a reason to bin it — but the day 3
                  and day 5 emails are written cold, so sending them to
                  somebody you have just spoken to can read badly. So it is
                  a question rather than a decision made for him. */}
              {sequenceLive ? (
                <label className="flex items-start gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-[11px] leading-relaxed text-foreground">
                  <input
                    type="checkbox"
                    checked={keepSequence}
                    onChange={(e) => setKeepSequence(e.target.checked)}
                    className="mt-0.5 accent-brand-pink"
                  />
                  <span>
                    Carry on with the day 3 and day 5 emails.{" "}
                    <span className="text-muted">
                      {keepSequence
                        ? "They will still go out as planned. They are written cold, so they will not mention your call."
                        : "Left unticked, this email goes and the two automatic ones are called off — nothing else writes to them."}
                    </span>
                  </span>
                </label>
              ) : (
                <div className="text-[11px] leading-relaxed text-muted">
                  No sequence is running for this one, so nothing automatic will write to them
                  afterwards. What happens next is yours.
                </div>
              )}
            </>
          )}
          <input
            value={compose.subject}
            onChange={(e) => setCompose({ ...compose, subject: e.target.value })}
            placeholder="Subject"
            className="rounded-lg border border-border bg-surface px-3 py-2 text-xs text-foreground outline-none focus:border-brand-pink"
          />
          <textarea
            value={compose.body}
            onChange={(e) => setCompose({ ...compose, body: e.target.value })}
            rows={12}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-xs leading-relaxed text-foreground outline-none focus:border-brand-pink"
          />
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <button
              type="button"
              onClick={send}
              disabled={sending}
              className="rounded-lg bg-brand-pink px-3 py-1.5 font-bold text-white disabled:opacity-50"
            >
              {sending ? "Sending…" : "Send it"}
            </button>
            <button
              type="button"
              onClick={() => setCompose(null)}
              className="rounded-lg border border-border px-2.5 py-1 font-semibold text-muted hover:text-foreground"
            >
              Cancel
            </button>
            {/* Kept for the times you would rather send it yourself: the
                draft goes to the clipboard and webmail opens next to it. */}
            <button
              type="button"
              onClick={() => take("draft copied", compose.body, true)}
              className="rounded-lg border border-border px-2.5 py-1 font-semibold text-muted hover:text-foreground"
              title="Copies the message and opens Hostinger webmail in a new tab"
            >
              Copy + webmail
            </button>
            <a
              href={mailtoHref(p.email, compose.subject, compose.body)}
              className="rounded-lg border border-border px-2.5 py-1 font-semibold text-muted hover:text-foreground"
              title="Opens the mail app on your phone with the draft filled in"
            >
              Mail app
            </a>
            {sendError && <span className="font-semibold text-red-500">{sendError}</span>}
          </div>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSave(p.id, { status: s })}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
              p.status === s ? STATUS_STYLE[s] : "border-border text-muted hover:text-foreground"
            }`}
          >
            {STATUS_LABEL[s]}
          </button>
        ))}
        <button
          type="button"
          onClick={openProfile}
          className="ml-auto text-[11px] font-semibold text-muted hover:text-foreground"
        >
          {profile ? "Close emails" : "Read the emails"}
        </button>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-[11px] font-semibold text-muted hover:text-foreground"
        >
          {p.notes && !open ? "Notes ✓" : open ? "Close notes" : "Notes"}
        </button>
        {/* Nothing is destroyed: this moves the row to the Deleted folder,
            where the same button brings it back. */}
        <button
          type="button"
          onClick={() => onDelete(p.id, !p.deletedAt)}
          className={`text-[11px] font-semibold ${
            p.deletedAt ? "text-brand-pink hover:underline" : "text-muted hover:text-red-500"
          }`}
        >
          {p.deletedAt ? "Put it back" : "Delete"}
        </button>
      </div>

      {/* The profile: everything known about this business in one place, and
          what to do about it. The call list answers who to ring; this
          answers what happened last time and what happens next. */}
      {profile && (
        <div className="mt-3 flex flex-col gap-3 rounded-xl border border-border bg-background px-3 py-3 text-[11px]">
          <div>
            <div className="font-bold uppercase tracking-wide text-muted">Next move</div>
            <p className="mt-1 text-xs font-semibold leading-relaxed text-foreground">
              {nextMove(p)}
            </p>
          </div>

          <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
            <Fact label="Phone" value={p.phone || "—"} />
            <Fact label="Email" value={p.email || "none published"} />
            <Fact label="Listing" value={`${p.reviews} reviews${p.rating ? ` · ${p.rating}★` : ""}`} />
            <Fact
              label="Site score"
              value={p.siteScore === null ? "not scanned" : `${p.siteScore.toFixed(1)} / 10`}
            />
            <Fact label="Scanned" value={p.scannedAt ? p.scannedAt.slice(0, 10) : "never"} />
            <Fact label="First called" value={p.calledAt ? p.calledAt.slice(0, 10) : "not yet"} />
            <Fact label="Town" value={p.town || "—"} />
            <Fact label="Found under" value={p.foundFor || p.industry || "—"} />
            <Fact
              label="Sequence"
              value={
                p.unsubscribedAt
                  ? "unsubscribed"
                  : p.emailDeadAt
                    ? `stopped — their address bounces${p.emailDeadReason ? ` (${p.emailDeadReason})` : ""}`
                    : p.repliedAt
                    ? `replied ${p.repliedAt.slice(0, 10)}`
                    : p.sequenceStoppedAt
                      ? `stopped${p.sequenceStopReason ? ` — ${p.sequenceStopReason}` : ""}`
                      : p.sequenceStartedAt
                        ? `running since ${p.sequenceStartedAt.slice(0, 10)}`
                        : "not started"
              }
            />
          </div>

          {p.website && (
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold uppercase tracking-wide text-muted">
                  How fast their site really is
                </span>
                <button
                  type="button"
                  onClick={checkSpeed}
                  disabled={speedState === "running"}
                  className="rounded-lg border border-border px-2.5 py-1 font-semibold hover:border-brand-pink hover:text-foreground disabled:opacity-50"
                >
                  {speedState === "running" ? "Measuring… (30s)" : speed ? "Measure again" : "Measure"}
                </button>
                {speed && (
                  <span className={`font-bold ${tone(speed.score / 10)}`}>
                    {speed.score}/100 on a phone
                  </span>
                )}
                {speedState === "failed" && <span className="text-red-500">couldn&apos;t measure</span>}
              </div>
              {speed && (
                <>
                  <ul className="mt-1.5 flex flex-col gap-1">
                    {speed.metrics.map((m) => (
                      <li key={m.label} className="leading-relaxed text-muted">
                        <span className="font-semibold text-foreground">{m.label}:</span> {m.value}{" "}
                        <span
                          className={
                            m.rating === "good"
                              ? "font-semibold text-emerald-500"
                              : m.rating === "average"
                                ? "font-semibold text-amber-500"
                                : m.rating === "poor"
                                  ? "font-semibold text-red-500"
                                  : "text-muted"
                          }
                        >
                          {m.rating === "unknown" ? "" : m.rating}
                        </span>
                        <br />
                        {m.why}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1.5 text-muted">
                    {speed.fromRealUsers
                      ? "These are real visitors on their site over the last month, not a test — which is why it is worth saying out loud on a call."
                      : "Measured by loading the page once. Google has not got enough real visitors on that site to report what people actually experience."}
                  </p>
                </>
              )}
            </div>
          )}

          {calls && calls.length > 0 && (
            <div>
              <div className="font-bold uppercase tracking-wide text-muted">
                Calls ({calls.length})
              </div>
              <ul className="mt-1 flex flex-col gap-1">
                {calls.map((c, i) => (
                  <li key={`${c.calledAt}-${i}`} className="rounded-lg border border-border px-2.5 py-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-foreground">
                        {callLabel(c.outcome)}
                      </span>
                      <span className="text-muted">{c.calledAt.slice(0, 10)}</span>
                      {c.minutes ? <span className="text-muted">{c.minutes} min</span> : null}
                      {c.caller ? <span className="text-muted">· {c.caller}</span> : null}
                      {/* Which of our numbers came up on their phone.
                          Only known for calls placed from here. */}
                      {c.shownAs ? (
                        <span className="text-muted" title="The number that showed on their phone">
                          · they saw {c.shownAs}
                        </span>
                      ) : null}
                    </div>
                    {c.notes && (
                      <p className="mt-1 leading-relaxed text-muted">{c.notes}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <div className="font-bold uppercase tracking-wide text-muted">
              Emails sent{history ? ` (${history.length})` : ""}
            </div>
            {history === null ? (
              <p className="mt-1 text-muted">Loading…</p>
            ) : history.length === 0 ? (
              <p className="mt-1 text-muted">Nothing sent to them yet.</p>
            ) : (
              <ul className="mt-1 flex flex-col gap-1">
                {history.map((e, i) => (
                  <li key={`${e.sentAt}-${i}`} className="rounded-lg border border-border px-2.5 py-1.5">
                    <button
                      type="button"
                      onClick={() => setOpenEmail(openEmail === i ? null : i)}
                      className="flex w-full flex-wrap items-center gap-2 text-left"
                    >
                      <span className="font-bold text-foreground">Email {e.step}</span>
                      <span className="text-muted">{e.sentAt.slice(0, 10)}</span>
                      <span
                        className={
                          e.status === "sent"
                            ? "font-semibold text-emerald-500"
                            : "font-semibold text-red-500"
                        }
                      >
                        {e.status}
                      </span>
                      <span className="truncate text-muted">{e.subject}</span>
                      <span className="ml-auto text-muted">{openEmail === i ? "−" : "+"}</span>
                    </button>
                    {openEmail === i && (
                      <pre className="mt-2 whitespace-pre-wrap font-sans leading-relaxed text-muted">
                        {e.body}
                      </pre>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {p.notes && !open && <p className="mt-2 text-xs italic text-muted">{p.notes}</p>}

      {open && (
        <div className="mt-3">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            onBlur={() => notes !== p.notes && onSave(p.id, { notes })}
            rows={3}
            placeholder="What they said, when to ring back…"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-brand-pink"
          />
          <p className="mt-1 text-[11px] text-muted">Saves when you click away.</p>
        </div>
      )}
    </li>
  );
}
