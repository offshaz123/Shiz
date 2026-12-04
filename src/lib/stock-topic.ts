import { TOPICS } from "./stock-photos";

/**
 * Which cupboard shelf a business belongs on.
 *
 * Its own module with almost no imports so it can be tested directly,
 * and because getting this wrong is visible: a stock photograph of a
 * restaurant kitchen behind a section on a plumber's rebuilt page is
 * worse than no photograph, and it is the kind of mistake nobody
 * notices until a prospect does.
 *
 * Matched against everything we know about them — the category the
 * listing gave us, the industry the search was run under, and the
 * headings their own site uses — because any one of those on its own
 * is wrong often enough to matter. A business listed as "shop" whose
 * own pages are all about haircuts is a barber.
 *
 * No match means no stock photographs, which is the right answer. A
 * generic office picture behind a scaffolder's page says nothing and
 * looks like a template.
 */

/**
 * Checked before anything else and, when it matches, the answer is no
 * photographs at all.
 *
 * "Pet grooming" was matching the barber shelf, because grooming is a
 * word both trades use — and a dog groomer's page with photographs of
 * a barber shop on it is precisely the mistake this module exists to
 * prevent. Where a word is shared, no picture beats the wrong one.
 */
const NOT_OURS = /\bpet|\bdog|\bcat\b|animal|kennel|cattery|groomer|veterinar|equine|horse/i;

const SIGNS: { topic: keyof typeof TOPICS; test: RegExp }[] = [
  { topic: "restaurant", test: /restaurant|takeaway|cafe|café|coffee|bistro|pizzeria|kitchen|catering|bakery|deli|pub|bar\b|food/i },
  { topic: "barber", test: /barber|hairdress|hair salon|grooming/i },
  { topic: "beauty", test: /beauty|nail|lash|brow|aesthetic|spa\b|massage|tanning|waxing|salon/i },
  // "wrap" on its own put a gift shop on the garage shelf. Vehicle
  // wrapping and window tinting are both real trades here, so they are
  // named with the thing they are done to rather than by the verb.
  { topic: "garage", test: /garage|mechanic|\bmot\b|car repair|bodyshop|tyre|detailing|valet|(car|vehicle|van|window)\s*(wrap|tint)|\bauto(motive)?\b|vehicle|motor/i },
  { topic: "trades", test: /\btrades?\b|plumb|electric|builder|building|roof|heating|boiler|carpent|joiner|plaster|decorat|landscap|garden|fencing|paving|scaffold|handyman|locksmith|glazi|drain/i },
  { topic: "gym", test: /gym|fitness|personal train|crossfit|pilates|yoga|martial|boxing/i },
  { topic: "clinic", test: /clinic|dental|dentist|physio|chiroprac|podiat|osteopath|optician|veterinar|medical|health/i },
  { topic: "retail", test: /shop|store|boutique|retail|florist|jewell|furniture|clothing/i },
  { topic: "property", test: /estate agent|letting|property|surveyor|conveyanc|mortgage broker/i },
  { topic: "professional", test: /account|solicitor|legal|consult|insurance|financial|bookkeep|recruit|architect|agency/i },
];

/**
 * @param category what the listing called them
 * @param industry which of our own industries the search ran under
 * @param words their own headings and services, joined up
 */
export function guessTopic(
  category: string,
  industry: string,
  words: string,
): string | null {
  // The listing's category first: it is the one somebody chose
  // deliberately. Then our own industry, then whatever their site says.
  if (NOT_OURS.test(`${category} ${industry} ${words}`)) return null;

  for (const source of [category, industry, words]) {
    if (!source) continue;
    const found = SIGNS.find((sign) => sign.test.test(source));
    if (found) return found.topic;
  }
  return null;
}
