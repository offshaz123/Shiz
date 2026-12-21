import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { reviewRequestEmail } from "@/lib/emails";
import { sendMail } from "@/lib/mail";
import { addPastedReviews, claimReviewRequests, parsePastedReviews, releaseReviewRequest } from "@/lib/reviews";

const SOURCES = ["whatsapp", "google", "tiktok", "instagram", "facebook", "in_person", "email"];
const MAX_EMAILS = 50;

// Admin → Reviews: paste many reviews at once, or many emails to ask for reviews.
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const text = String(b.text ?? "").slice(0, 100_000);

  if (b.action === "reviews") {
    const source = SOURCES.includes(b.source) ? b.source : "whatsapp";
    const { reviews, skipped } = parsePastedReviews(text);
    if (!reviews.length) return Response.json({ error: "No reviews found. Use one per line: Name | 5 | what they said" }, { status: 400 });
    const added = await addPastedReviews(reviews, source);
    revalidatePath("/");
    revalidatePath("/reviews");
    return Response.json({ ok: true, message: `Added ${added} review${added === 1 ? "" : "s"}${reviews.length > added ? ` (${reviews.length - added} already there)` : ""}.`, skipped });
  }

  if (b.action === "emails") {
    // "Name, email" or "Name <email>" or just the email, one per line or comma separated.
    const people = new Map<string, string>();
    for (const line of text.split(/\r?\n|;/)) {
      const email = line.match(/[^\s<>,;"']+@[^\s<>,;"']+\.[a-z]{2,}/i)?.[0]?.toLowerCase();
      if (!email) continue;
      const name = line.replace(email, "").replace(/[<>,"']/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
      if (!people.has(email)) people.set(email, name);
    }
    if (!people.size) return Response.json({ error: "No email addresses found." }, { status: 400 });
    if (people.size > MAX_EMAILS) return Response.json({ error: `Please send ${MAX_EMAILS} or fewer at a time.` }, { status: 400 });
    const fresh = await claimReviewRequests([...people].map(([email, name]) => ({ email, name })));
    let sent = 0;
    const failed: string[] = [];
    for (const p of fresh) {
      try {
        await sendMail({ to: p.email, ...reviewRequestEmail(p.name) });
        sent++;
      } catch (err) {
        console.error("Review request failed", p.email, err);
        failed.push(p.email);
        await releaseReviewRequest(p.email).catch(() => {});
      }
    }
    const recent = people.size - fresh.length;
    return Response.json({
      ok: true,
      message: `Sent ${sent} review request${sent === 1 ? "" : "s"}.${recent ? ` ${recent} skipped: already asked in the last 30 days.` : ""}`,
      skipped: failed.map((e) => `Couldn't send to ${e}`),
    });
  }
  return Response.json({ error: "Unknown action." }, { status: 400 });
}
