/**
 * Every page behind the admin login, and who is allowed to open it.
 *
 * Its own module with no imports, because three different things need the
 * same list and must not disagree about it: the navigation bar draws it in
 * the browser, each page checks it on the server, and the staff screen
 * draws a switch for each one. A list that lives in the nav component means
 * a page can be hidden from the bar and still open if you know the address,
 * which is not permission, it is decoration.
 *
 * The owner is Walid, logging in with ADMIN_PASSWORD. Everybody else is a
 * staff row with its own password and its own set of these keys.
 */

import type { AdminGroupKey } from "./nav-groups";

export type PageKey =
  | "overview"
  | "today"
  | "calendar"
  | "leads"
  | "money"
  | "clients"
  | "prospects"
  | "emails"
  | "company"
  | "scan"
  | "phone"
  | "guide"
  | "office"
  | "health"
  | "staff"
  | "settings";

/** A part of a page worth jumping straight to. */
/**
 * Some pages are not worth a permission.
 *
 * A page that only ever shows somebody their own setup, and tells them
 * how to make their own laptop work, is not a thing to be granted. The
 * first person who needed the phone setup page could not open it,
 * which made it a page that exists so nobody has to ask, that you had
 * to ask for.
 */
export type PageSection = {
  /** The id on the heading in that page. */
  id: string;
  label: string;
};

export type AdminPage = {
  key: PageKey;
  /** Which heading it sits under in the side column. */
  group: AdminGroupKey;
  href: string;
  label: string;
  hint: string;
  /**
   * What is on that page, for the hover menu.
   *
   * Walid's point: the reviews are at the bottom of the enquiries page and
   * nothing anywhere says so, so the only way to find them is to have been
   * told. A page with more than one thing on it should say what those
   * things are before you open it.
   */
  sections?: PageSection[];
  /**
   * False for pages the owner alone ever sees, whatever the switches say.
   * Only the staff screen is like this: a member of staff who could grant
   * themselves the clients page has no permissions at all.
   */
  canGrant: boolean;
  /** Whether a new member of staff gets it before anybody sets anything. */
  onByDefault: boolean;
  /** What a member of staff sees if they try the address anyway. */
  why?: string;
  /** Visible to anybody signed in, with no permission needed. */
  alwaysOn?: boolean;
};

export const ADMIN_PAGES: AdminPage[] = [
  {
    key: "overview",
    group: "day",
    href: "/admin",
    label: "Overview",
    hint: "What the system has done on its own",
    sections: [
      { id: "scheduler", label: "Is the scheduler running" },
      { id: "pipeline", label: "Both countries, side by side" },
      { id: "sent", label: "What has been emailed" },
    ],
    canGrant: true,
    onByDefault: true,
  },
  {
    key: "today",
    group: "day",
    href: "/admin/today",
    label: "Today",
    hint: "What to do now",
    canGrant: true,
    onByDefault: true,
    sections: [
      { id: "diary", label: "The diary" },
    ],
  },
  {
    key: "calendar",
    group: "day",
    href: "/admin/calendar",
    label: "Calendar",
    hint: "Everything promised, by the day it was promised for",
    canGrant: false,
    onByDefault: true,
    // Nobody is granted their own diary.
    //
    // The page only ever shows the person looking at it their own
    // promises, in their own countries — the owner is the one exception
    // and sees the team's. There is nothing on it to withhold, and a
    // permission would mean every member of staff who already exists
    // cannot open it until somebody remembers to tick a box. That is
    // exactly what happened with the phone setup page: a page that
    // exists so nobody has to ask, that you had to ask for.
    alwaysOn: true,
  },
  {
    key: "leads",
    group: "winning",
    href: "/admin/leads",
    label: "Enquiries",
    // "Leads" meant nothing to anybody who had not had it explained.
    // These are people who came to us and asked for something, which is
    // what the word enquiry already says.
    hint: "People who asked us for a free website audit, and your reviews",
    sections: [
      { id: "enquiries", label: "Who has asked for an audit" },
      { id: "reviews", label: "Reviews waiting for approval" },
      { id: "traffic", label: "Most viewed pages" },
    ],
    canGrant: true,
    onByDefault: true,
  },
  {
    key: "money",
    group: "winning",
    href: "/admin/money",
    label: "Warm list",
    hint: "Everybody who already put their hand up and was never closed",
    canGrant: true,
    onByDefault: true,
  },
  {
    key: "clients",
    group: "customers",
    href: "/admin/clients",
    label: "Clients",
    hint: "Who pays us, their logins and their ad spend",
    sections: [
      { id: "list", label: "Who pays us" },
      { id: "add", label: "Add a client" },
    ],
    canGrant: true,
    // Off to begin with. It carries other businesses' logins, their spend
    // and their customers' details, and it is the one page Walid named.
    onByDefault: false,
  },
  {
    key: "prospects",
    group: "winning",
    href: "/admin/prospects",
    label: "Who to call",
    hint: "Every business found, and what has been sent to each",
    sections: [
      { id: "find", label: "Find more businesses" },
      { id: "list", label: "The call list" },
    ],
    canGrant: true,
    onByDefault: true,
  },
  {
    key: "emails",
    group: "winning",
    href: "/admin/emails",
    label: "Emails",
    hint: "Everything sent and everything that came back, both countries",
    sections: [
      { id: "counts", label: "How many have gone out" },
      { id: "inbox", label: "Replies, sent, bounced" },
    ],
    canGrant: true,
    onByDefault: true,
  },
  {
    key: "company",
    group: "tools",
    href: "/admin/company",
    label: "Company check",
    hint: "The official register",
    canGrant: true,
    onByDefault: true,
  },
  {
    key: "scan",
    group: "tools",
    href: "/admin/scan",
    label: "Scan a site",
    hint: "Audit any website — safe to show a customer",
    canGrant: true,
    onByDefault: true,
  },
  {
    key: "guide",
    group: "day",
    href: "/admin/guide",
    label: "How it all works",
    hint: "Read this first — what the system does and what you do",
    sections: [
      { id: "shape", label: "The whole thing in one minute" },
      { id: "finding", label: "Where the businesses come from" },
      { id: "scanning", label: "What the scan does" },
      { id: "website", label: "Website or no website" },
      { id: "emails", label: "What the emails do on their own" },
      { id: "calling", label: "Your job: the call list" },
      { id: "outcomes", label: "What to press after a call" },
      { id: "words", label: "Words you will see" },
    ],
    // Everybody, always. It is the page that explains the others, so
    // needing permission for it is the wrong way round — a new person
    // who cannot read it is a new person who has to be told everything
    // twice.
    alwaysOn: true,
    canGrant: false,
    onByDefault: true,
  },
  {
    key: "phone",
    group: "setup",
    href: "/admin/phone",
    label: "Phone setup",
    hint: "How to get the calling app working on your laptop",
    // Everybody, always. It holds nothing but their own settings.
    alwaysOn: true,
    sections: [
      { id: "your-details", label: "Your own settings" },
      { id: "download", label: "Download the app" },
      { id: "sign-in", label: "Sign in" },
      { id: "how-it-works", label: "How calling works" },
      { id: "when-it-breaks", label: "When it does not work" },
    ],
    canGrant: false,
    onByDefault: true,
  },
  {
    key: "office",
    group: "tools",
    href: "/admin/office",
    label: "Office",
    hint: "The jobs that run on their own, as a room you can look at",
    canGrant: true,
    onByDefault: false,
  },
  {
    key: "health",
    group: "tools",
    href: "/admin/health",
    label: "System check",
    hint: "Is anything broken",
    canGrant: true,
    onByDefault: false,
  },
  {
    key: "staff",
    group: "setup",
    href: "/admin/staff",
    label: "Team",
    hint: "Who can sign in, what they can see, and what they have done",
    sections: [
      { id: "your-extension", label: "Your own extension" },
      { id: "people", label: "Who can sign in" },
      { id: "add", label: "Add somebody" },
      { id: "sittings", label: "Signed in and signed out" },
      { id: "log", label: "Everything that has happened" },
    ],
    canGrant: false,
    onByDefault: false,
  },
  {
    key: "settings",
    group: "setup",
    href: "/admin/settings",
    label: "Settings",
    hint: "The things set once for the whole company",
    sections: [
      { id: "account", label: "Phone system account number" },
      { id: "numbers", label: "The number businesses see" },
    ],
    // The owner's, like Team. Nothing on it belongs to one person, so
    // there is nothing here anybody else needs.
    canGrant: false,
    onByDefault: false,
  },
];

/** The keys a brand new member of staff starts with. */
export function defaultPages(): PageKey[] {
  return ADMIN_PAGES.filter((p) => p.canGrant && p.onByDefault).map((p) => p.key);
}

/** The keys that can be switched on and off at all. */
export function grantablePages(): AdminPage[] {
  return ADMIN_PAGES.filter((p) => p.canGrant);
}

/**
 * The pages everybody gets without being given them.
 *
 * Needed on the Team screen. That screen draws a tickbox per grantable
 * page, so a page nobody has to be granted appears nowhere on it —
 * which made it look as though staff did not have the guide at all.
 * They did; there was simply no way to see it from the side where
 * access is managed.
 */
export function alwaysOnPages(): AdminPage[] {
  return ADMIN_PAGES.filter((p) => p.alwaysOn);
}

/**
 * Which page an address belongs to.
 *
 * Longest match first, so /admin/clients/4/invoices resolves to clients
 * rather than to the overview, which every path starts with.
 */
export function pageFor(pathname: string): AdminPage | null {
  const matches = ADMIN_PAGES.filter((page) =>
    page.href === "/admin" ? pathname === "/admin" : pathname.startsWith(page.href),
  );
  return matches.sort((a, b) => b.href.length - a.href.length)[0] ?? null;
}

/** How many new things each page has, for the badges. Declared here, with
 *  the page list, so the navigation can be typed without importing the
 *  module that counts them — that one opens a database connection. */
export type NewCounts = Partial<Record<PageKey, number>>;

export function labelFor(key: PageKey): string {
  return ADMIN_PAGES.find((p) => p.key === key)?.label ?? key;
}
