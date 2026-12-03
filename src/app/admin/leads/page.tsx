import type { Metadata } from "next";
import { canSee, currentUser } from "@/lib/admin-auth";
import { AdminHeading } from "@/components/AdminHeading";
import { isDbConfigured } from "@/lib/db";
import { getLeads, getStats, type AdminLead } from "@/lib/admin-data";
import { getAllReviews, type Review } from "@/lib/reviews";
import { ImportReviews } from "@/components/ImportReviews";
import { LoginForm } from "../LoginForm";
import { NotYours } from "../NotYours";
import { markPageSeen } from "@/lib/whats-new";
import { moderateReview, removeReview, saveNote, sendStepNow, setContacted } from "../actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

const SEQUENCE = [1, 3, 6];

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="text-2xl font-bold text-foreground">{value}</div>
      <div className="mt-1 text-xs text-muted">{label}</div>
    </div>
  );
}

function when(iso: string): string {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function LeadCard({ lead }: { lead: AdminLead }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold text-foreground">{lead.name}</h3>
          <p className="mt-1 text-sm text-muted">{when(lead.createdAt)}</p>
        </div>
        <form action={setContacted}>
          <input type="hidden" name="id" value={lead.id} />
          <input type="hidden" name="contacted" value={lead.contacted ? "0" : "1"} />
          <button
            type="submit"
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              lead.contacted
                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "border border-border text-muted hover:text-foreground"
            }`}
          >
            {lead.contacted ? "Contacted" : "Mark contacted"}
          </button>
        </form>
      </div>

      <div className="mt-4 flex flex-col gap-1.5 text-sm">
        <a href={`tel:${lead.phone}`} className="text-foreground hover:text-brand-pink">
          {lead.phone}
        </a>
        <a href={`mailto:${lead.email}`} className="break-all text-foreground hover:text-brand-pink">
          {lead.email}
        </a>
        <a
          href={lead.website.startsWith("http") ? lead.website : `https://${lead.website}`}
          target="_blank"
          rel="noreferrer noopener"
          className="break-all text-muted hover:text-foreground"
        >
          {lead.website}
        </a>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {/* Only shown when it's true, because it's the one state that changes
            what you may do: an unsubscribed lead gets no more emails. */}
        {lead.unsubscribed && (
          <span className="rounded-full bg-red-500/15 px-2.5 py-1 text-[11px] font-semibold text-red-600 dark:text-red-400">
            Unsubscribed
          </span>
        )}

        {/* What the follow-up sequence has actually sent. Greyed means not yet
            sent — either it isn't due, or they never opted in, in which case
            it never will be. */}
        {SEQUENCE.map((step) => {
          const sent = lead.emailsSent.includes(step);
          if (sent) {
            return (
              <span
                key={step}
                title={`Day ${step} email sent`}
                className="rounded-full bg-brand-pink/15 px-2.5 py-1 text-[11px] font-semibold text-brand-pink"
              >
                Day {step}
              </span>
            );
          }
          // Not sent yet, so the pill is the button that sends it.
          return (
            <form key={step} action={sendStepNow}>
              <input type="hidden" name="id" value={lead.id} />
              <input type="hidden" name="step" value={step} />
              <button
                type="submit"
                title={`Send the day ${step} email now`}
                className="rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted/70 transition-colors hover:border-brand-pink/50 hover:text-foreground"
              >
                Day {step} · send
              </button>
            </form>
          );
        })}
      </div>

      <form action={saveNote} className="mt-4 flex flex-col gap-2">
        <input type="hidden" name="id" value={lead.id} />
        <textarea
          name="note"
          rows={2}
          defaultValue={lead.notes ?? ""}
          placeholder="Notes — what you said, when to call back"
          className="w-full resize-y rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-brand-pink/60 focus:outline-none"
        />
        <button
          type="submit"
          className="self-start rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted hover:text-foreground"
        >
          Save note
        </button>
      </form>
    </div>
  );
}

const REVIEW_TONE: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  approved: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  hidden: "bg-muted/20 text-muted",
};

function ReviewCard({ review }: { review: Review }) {
  const action =
    "rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted hover:text-foreground";

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span aria-label={`${review.rating} out of 5`} className="text-amber-400">
              {"\u2605".repeat(review.rating)}
              <span className="text-border">{"\u2605".repeat(5 - review.rating)}</span>
            </span>
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${REVIEW_TONE[review.status]}`}>
              {review.status}
            </span>
          </div>
          <h3 className="mt-2 font-semibold text-foreground">
            {review.name}
            {review.business && <span className="font-normal text-muted"> · {review.business}</span>}
          </h3>
          <p className="mt-1 text-sm text-muted">{when(review.createdAt)}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-foreground">{review.body}</p>

      {review.email && (
        <a href={`mailto:${review.email}`} className="mt-3 block break-all text-xs text-muted hover:text-foreground">
          {review.email}
        </a>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {review.status !== "approved" && (
          <form action={moderateReview}>
            <input type="hidden" name="id" value={review.id} />
            <input type="hidden" name="status" value="approved" />
            <button type="submit" className={`${action} !text-emerald-600 dark:!text-emerald-400`}>
              Approve
            </button>
          </form>
        )}
        {review.status !== "hidden" && (
          <form action={moderateReview}>
            <input type="hidden" name="id" value={review.id} />
            <input type="hidden" name="status" value="hidden" />
            <button type="submit" className={action}>
              Hide
            </button>
          </form>
        )}
        {/* Delete only once it is hidden. Two steps rather than one, so a
            single mis-click can never destroy something a customer wrote. */}
        {review.status === "hidden" && (
          <form action={removeReview}>
            <input type="hidden" name="id" value={review.id} />
            <button type="submit" className={`${action} !text-red-600 dark:!text-red-400`}>
              Delete permanently
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function NoDatabase() {
  return (
    <div className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-6">
      <h2 className="font-semibold text-foreground">No database connection</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {isDbConfigured()
          ? "The credentials are set but the connection failed. Check Runtime logs in hPanel for the error — the usual causes are a wrong password or DB_HOST set to localhost instead of 127.0.0.1."
          : "The database environment variables aren't set. Add DB_HOST, DB_PORT, DB_NAME, DB_USER and DB_PASS in hPanel under Environment variables, then redeploy."}
      </p>
    </div>
  );
}

export default async function AdminLeadsPage() {
  const who = await currentUser();
  if (!who) return <LoginForm />;
  if (!canSee(who, "leads")) return <NotYours page="leads" />;
  // Opening the page is what clears its badge.
  await markPageSeen(who.id, "leads");

  const [stats, leads, reviews] = await Promise.all([
    getStats(),
    getLeads(),
    getAllReviews(),
  ]);

  const pendingReviews = (reviews ?? []).filter((r) => r.status === "pending").length;

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <AdminHeading title="Enquiries">
        Somebody put their website into the free audit on shazmarketing.com and asked for the
        report. That is what an enquiry is here: a stranger who came to us rather than one we
        went and found. The businesses we approach are on Who to call. Your reviews are at the
        bottom of this page.
      </AdminHeading>

      {!stats || !leads ? (
        <div className="mt-8">
          <NoDatabase />
        </div>
      ) : (
        <>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <Stat label="Total leads" value={stats.totalLeads} />
            <Stat label="Last 7 days" value={stats.leadsThisWeek} />
            <Stat label="Not yet contacted" value={stats.uncontacted} />
            <Stat label="Unsubscribed" value={stats.unsubscribed} />
            <Stat label="Page views, 7 days" value={stats.viewsThisWeek} />
          </div>

          {stats.topPages.length > 0 && (
            <div id="traffic" className="mt-6 scroll-mt-6 grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h2 className="text-sm font-semibold text-foreground">
                  Most viewed pages
                </h2>
                <p className="mt-0.5 text-[11px] text-muted">Last 7 days</p>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {stats.topPages.map((page) => (
                    <li key={page.path} className="flex justify-between gap-4 text-sm">
                      <span className="truncate text-muted">{page.path}</span>
                      <span className="shrink-0 font-semibold text-foreground">{page.views}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Collected since this site went up and never shown
                  anywhere until now. "Where do my visitors come from" is
                  the most useful question on this page and the answer
                  was already in the table. */}
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h2 className="text-sm font-semibold text-foreground">Where they came from</h2>
                <p className="mt-0.5 text-[11px] text-muted">
                  Counted for everybody, whether or not they accept cookies
                </p>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {stats.topSources.length === 0 ? (
                    <li className="text-sm text-muted">Nothing yet this week.</li>
                  ) : (
                    stats.topSources.map((s) => (
                      <li key={s.source} className="flex justify-between gap-4 text-sm">
                        <span className="truncate text-muted">
                          {s.source === "direct" ? "Typed in or bookmarked" : s.source}
                        </span>
                        <span className="shrink-0 font-semibold text-foreground">{s.views}</span>
                      </li>
                    ))
                  )}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5">
                <h2 className="text-sm font-semibold text-foreground">What they are on</h2>
                <p className="mt-0.5 text-[11px] text-muted">
                  Decides what the site should be built for
                </p>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {stats.devices.length === 0 ? (
                    <li className="text-sm text-muted">Nothing yet this week.</li>
                  ) : (
                    stats.devices.map((d) => {
                      const total = stats.devices.reduce((a, b) => a + b.views, 0) || 1;
                      const share = Math.round((d.views / total) * 100);
                      return (
                        <li key={d.device} className="flex justify-between gap-4 text-sm">
                          <span className="truncate capitalize text-muted">{d.device}</span>
                          <span className="shrink-0 font-semibold text-foreground">
                            {d.views}{" "}
                            <span className="font-normal text-muted">({share}%)</span>
                          </span>
                        </li>
                      );
                    })
                  )}
                </ul>
              </div>
            </div>
          )}

          <div id="enquiries" className="mt-8 scroll-mt-6 flex flex-col gap-4">
            {leads.length === 0 ? (
              <p className="rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
                Nobody has run a scan yet. They&apos;ll appear here as soon as they do.
              </p>
            ) : (
              leads.map((lead) => <LeadCard key={lead.id} lead={lead} />)
            )}
          </div>

          <div id="reviews" className="mt-14 scroll-mt-6">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Reviews
              {pendingReviews > 0 && (
                <span className="ml-3 rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                  {pendingReviews} waiting
                </span>
              )}
            </h2>
            <p className="mt-2 text-sm text-muted">
              Reviews people leave through the website wait here until you approve them. Ones you
              paste in yourself go straight on.
            </p>

            <div className="mt-6">
              <ImportReviews />
            </div>

            <div className="mt-6 flex flex-col gap-4">
              {!reviews || reviews.length === 0 ? (
                <p className="rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
                  No reviews yet. Send customers to{" "}
                  <span className="text-foreground">shazmarketing.com/leave-a-review</span>.
                </p>
              ) : (
                reviews.map((review) => <ReviewCard key={review.id} review={review} />)
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
