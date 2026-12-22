import type { Metadata } from "next";
import Link from "next/link";
import { canSee, currentUser } from "@/lib/admin-auth";
import { AdminHeading } from "@/components/AdminHeading";
import { LoginForm } from "../LoginForm";
import { NotYours } from "../NotYours";
import { PhoneSystemSettings } from "@/components/PhoneSystemSettings";
import { callerIdFor, outreachHeldReason, pbxId, searchHeld } from "@/lib/settings";
import { setOutreachHeld, setSearchHeld } from "./actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Settings",
  robots: { index: false, follow: false },
};

/**
 * The settings that belong to the company rather than to a person.
 *
 * They had ended up wherever there was room. The phone system's account
 * number — the same for everybody — and the two numbers a business sees
 * when we ring it were both inside the box on the Team page where the
 * owner sets his own extension, under a heading that said "Your own
 * extension" and meant nothing of the sort.
 *
 * The test for whether something belongs here: does it describe the
 * company, or one person, or one business we work for? Company things
 * live here under a heading that says what they are. A person's own
 * extension stays with the people, on Team. What one client pays for
 * stays on that client.
 */
export default async function SettingsPage() {
  const who = await currentUser();
  if (!who) return <LoginForm />;
  if (!canSee(who, "settings")) return <NotYours page="settings" />;

  const [pbx, uk, us, held, outreachHeld] = await Promise.all([
    pbxId(),
    callerIdFor("uk"),
    callerIdFor("us"),
    searchHeld(),
    outreachHeldReason(),
  ]);

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <AdminHeading title="Settings">
        The things that are set once for the whole company. Anything belonging to one person is on{" "}
        <Link href="/admin/staff" className="underline hover:text-brand-pink">
          Team
        </Link>
        ; anything belonging to one client is on that client&apos;s own page.
      </AdminHeading>

      <section id="phone" className="mt-8 scroll-mt-6">
        <h2 className="text-xs font-bold uppercase tracking-wide text-muted">The phone system</h2>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Set these two and every person&apos;s calling app signs in, and every business sees a
          number from its own country.
        </p>

        <div className="mt-4">
          <PhoneSystemSettings pbxId={pbx} ukNumber={uk} usNumber={us} />
        </div>
      </section>

      <section id="finding" className="mt-10 scroll-mt-6">
        <h2 className="text-xs font-bold uppercase tracking-wide text-muted">
          Finding new businesses
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          The daily job searches Google for new businesses to write to. While this is held it
          stops searching, so the emails already waiting can be worked through first. Scanning the
          businesses already found carries on either way.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-4">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              held ? "bg-amber-500/15 text-amber-500" : "bg-emerald-500/15 text-emerald-500"
            }`}
          >
            {held ? "Held — not searching" : "Searching daily"}
          </span>
          <form action={setSearchHeld}>
            <input type="hidden" name="hold" value={held ? "0" : "1"} />
            <button
              type="submit"
              className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-pink/60"
            >
              {held ? "Start searching again" : "Hold the search"}
            </button>
          </form>
        </div>
      </section>

      <section id="outreach" className="mt-10 scroll-mt-6">
        <h2 className="text-xs font-bold uppercase tracking-wide text-muted">Cold emails</h2>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Whether the sequence sends to businesses at all. It holds itself if the mail provider
          switches sending off, so it does not go straight back to full volume the moment sending
          is switched on again. Invoices and replies to enquiries are not affected by this.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-4">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              outreachHeld ? "bg-amber-500/15 text-amber-500" : "bg-emerald-500/15 text-emerald-500"
            }`}
          >
            {outreachHeld ? "Held — not sending" : "Sending"}
          </span>
          {outreachHeld && <span className="text-xs text-muted">{outreachHeld}</span>}
          <form action={setOutreachHeld}>
            <input type="hidden" name="hold" value={outreachHeld ? "0" : "1"} />
            <button
              type="submit"
              className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-pink/60"
            >
              {outreachHeld ? "Start sending again" : "Hold cold emails"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
