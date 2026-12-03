import type { Metadata } from "next";
import { currentUser } from "@/lib/admin-auth";
import { AdminHeading } from "@/components/AdminHeading";
import { LoginForm } from "../LoginForm";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "How it all works",
  robots: { index: false, follow: false },
};

/**
 * The page that explains the other pages.
 *
 * Written for somebody on their first week who has never seen a system
 * like this, because that is who reads it. Walid spent an afternoon
 * walking a new agent through where businesses come from, what the scan
 * does and which list a business ends up on, and asked for it written
 * down so the next person does not need that afternoon.
 *
 * Three rules it is written to, and they are worth keeping to if this
 * is ever edited:
 *
 *  - Short words. Not "prospect qualification", not "pipeline", not
 *    "sequence" without saying what a sequence is. Somebody reading
 *    their second language at seven in the evening should not have to
 *    stop and work out a word.
 *  - Say what to do, not what the system is. "Press No answer" beats
 *    "outcomes are recorded against the prospect record".
 *  - No numbers that could go stale. Figures belong on the pages that
 *    read them from the database; a number typed into a sentence here
 *    is a number that will be wrong within a month and quietly believed
 *    for a year.
 *
 * Open to everybody who can sign in. A page that explains the system,
 * behind a permission somebody has to ask for, is the wrong way round.
 */

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-pink/40 bg-brand-pink/10 text-sm font-bold text-foreground">
        {n}
      </span>
      <div className="pt-1">
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
        <div className="mt-1 flex flex-col gap-2 text-sm leading-relaxed text-muted">
          {children}
        </div>
      </div>
    </li>
  );
}

function Part({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-6 border-t border-border pt-8">
      <h2 className="text-base font-bold text-foreground">{title}</h2>
      {lead && <p className="mt-1 text-sm leading-relaxed text-muted">{lead}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Word({ word, means }: { word: string; means: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface px-4 py-3">
      <p className="text-sm font-bold text-foreground">{word}</p>
      <p className="mt-0.5 text-sm leading-relaxed text-muted">{means}</p>
    </div>
  );
}

export default async function GuidePage() {
  const who = await currentUser();
  if (!who) return <LoginForm />;

  const you = who.name.trim().split(/\s+/)[0] || "there";

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
      <AdminHeading title="How it all works">
        Read this once, {you}. It explains every other page, in plain words.
      </AdminHeading>

      <section id="shape" className="mt-8 scroll-mt-6 rounded-2xl border border-brand-pink/30 bg-brand-pink/5 px-5 py-5">
        <h2 className="text-sm font-bold text-foreground">The whole thing in one minute</h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground">
          We sell marketing to small businesses in Britain and America. The system finds those
          businesses, looks at their website, writes to them, and then gives you a list of who to
          ring. Every page in the menu is one step of that.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          You do not have to find anybody or write any emails. That happens on its own, overnight
          and through the day. Your job starts at <strong className="text-foreground">Who to call</strong>.
        </p>
      </section>

      <div className="mt-10 flex flex-col gap-10">
        <Part
          id="finding"
          title="Where the businesses come from"
          lead="Nobody types these in. The system goes and finds them."
        >
          <ol className="flex flex-col gap-5">
            <Step n={1} title="It searches Google for a trade in a town">
              <p>
                Something like &ldquo;plumbers in Romford&rdquo; or &ldquo;barbers in
                Dallas&rdquo;. It takes the businesses Google lists, with their name, phone
                number, address, website and how many reviews they have.
              </p>
            </Step>
            <Step n={2} title="It throws most of them away">
              <p>
                A business with hundreds of reviews and a good website does not need us. The
                system keeps the ones where there is obviously something to fix.
              </p>
            </Step>
            <Step n={3} title="What is left goes on the list">
              <p>
                That is the list you see under <strong className="text-foreground">Who to call</strong>.
                When it starts running low, the system goes and searches more towns on its own.
              </p>
            </Step>
          </ol>
        </Part>

        <Part
          id="scanning"
          title="What the scan does"
          lead="Before anybody is written to or rung, the system reads their website."
        >
          <p className="text-sm leading-relaxed text-muted">
            It opens their site the way a customer would and looks for the things that lose a
            business enquiries. Does the phone number work when you tap it on a phone? Is there a
            way to get in touch without hunting? Does it load quickly? Does it work on a phone at
            all? Does Google understand what they do and where they are?
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            It gives their site a score out of 100 and a list of what is wrong. That list is not
            our opinion — every item is a thing the scan actually found. It is what you talk about
            on the call, and it is why the opening line is different for every business.
          </p>
          <p className="mt-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-foreground">
            A business that has not been scanned yet has nothing true to say to them, so nothing is
            sent and they sit at the bottom of the call list until the scan gets to them.
          </p>
        </Part>

        <Part
          id="website"
          title="Website or no website — two different calls"
          lead="This is the main split on the call list, and the two are not the same job."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface px-4 py-4">
              <p className="text-sm font-bold text-foreground">No website at all</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                The easiest call. There is nothing to criticise — people are searching for them
                and finding nothing. You are offering to build the thing they are missing.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                These are on the <strong className="text-foreground">No website</strong> tab.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface px-4 py-4">
              <p className="text-sm font-bold text-foreground">Has a website</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                A harder call, because they already think it is sorted. You open with the one
                thing the scan found that is costing them enquiries.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                These are on the <strong className="text-foreground">Has a website</strong> tab.
                For the best of them, the system builds a free rebuilt version of their homepage
                and emails them the link.
              </p>
            </div>
          </div>
        </Part>

        <Part
          id="emails"
          title="What the emails do on their own"
          lead="You do not send these. They go out by themselves, and they stop by themselves."
        >
          <ol className="flex flex-col gap-5">
            <Step n={1} title="A first email, saying what we found">
              <p>
                It names one or two real things wrong with their website. For some of them it also
                carries a link to a new version of their homepage that the system has built out of
                their own photos and words.
              </p>
            </Step>
            <Step n={2} title="Two reminders, on day three and day five">
              <p>
                Short ones. If they reply, unsubscribe, or the address bounces, everything stops
                straight away and nothing else is ever sent.
              </p>
            </Step>
            <Step n={3} title="Then it is your turn">
              <p>
                That is where the phone comes in. By the time you ring, most of them have had
                something from us in writing — so you are not a stranger, you are a follow-up.
              </p>
            </Step>
          </ol>
          <p className="mt-5 rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-foreground">
            Emails only go out in that country&rsquo;s own working hours — ten in the morning and
            two in the afternoon, their time, not ours. Nothing lands in the middle of somebody&rsquo;s
            night.
          </p>
        </Part>

        <Part
          id="calling"
          title="Your job: the call list"
          lead="Open Who to call. Work down the tabs in this order."
        >
          <ol className="flex flex-col gap-5">
            <Step n={1} title="Call these first">
              <p>
                These businesses have opened the new website we built for them — some of them
                three or four times. That means they have looked at it, probably shown somebody,
                and are thinking about it.
              </p>
              <p>
                <strong className="text-foreground">These are the best calls on the list.</strong>{" "}
                Ring them before anybody else, and open by asking what they thought of it. Do not
                sell. Just ask.
              </p>
            </Step>
            <Step n={2} title="Ring today">
              <p>
                Anybody who asked you to call them back on a day that has arrived, plus the
                businesses with the most obviously wrong with them.
              </p>
            </Step>
            <Step n={3} title="No website, then Has a website">
              <p>The ordinary list. Work down it. The order is already right — do not skip about.</p>
            </Step>
            <Step n={4} title="No answer">
              <p>
                The ones you rang where nobody picked up. Come back to these later in the day, at a
                different time from the last try.
              </p>
            </Step>
          </ol>

          <div className="mt-6 rounded-xl border border-brand-pink/40 bg-brand-pink/5 px-4 py-4">
            <p className="text-sm font-bold text-foreground">Before every single call</p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground">
              Press <strong>Script</strong>. It tells you why this business is on the list, the
              exact line to open with, what is wrong with their site, what to ask for, and what to
              say to the five things people come back with.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              It opens by itself when you press Call too, so if you forget it is still there. There
              is a clock on it — the call should be under a few minutes.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              What you are trying to win is their WhatsApp number, not a sale. A phone call costs
              money every minute; WhatsApp costs nothing and they actually reply to it.
            </p>
          </div>
        </Part>

        <Part
          id="outcomes"
          title="What to press after a call"
          lead="Press something every time, even when nothing happened. It is how the list stays right for you tomorrow."
        >
          <div className="flex flex-col gap-3">
            <Word
              word="No answer"
              means="Rang, nobody picked up. They go to the No answer tab so you can try again later at a different time."
            />
            <Word
              word="Spoke to them"
              means="You got through and had a conversation. Write what was said in the notes — whoever opens this next, including you in a fortnight, has only got what you typed."
            />
            <Word
              word="Call back"
              means="They asked you to ring another time. Put the day and time in and it appears on Today when it comes round."
            />
            <Word
              word="Not interested"
              means="They said no. Press it. Nothing automatic is ever sent to them again, and that is the point of pressing it."
            />
            <Word
              word="Wrong number"
              means="The number does not work or is not them. It stops anybody wasting the same thirty seconds you just did."
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Never leave a call unlogged. A business with no outcome against it looks exactly like
            one nobody has tried, so it comes back round and gets rung twice — which is the one
            thing that makes us look like a machine.
          </p>
        </Part>

        <Part id="words" title="Words you will see" lead="Short versions, in case any of these are new.">
          <div className="flex flex-col gap-3">
            <Word
              word="Prospect"
              means="A business we have found but who is not a customer. Most of the call list."
            />
            <Word
              word="Client"
              means="A business that pays us. Different list entirely, and not something you need to touch."
            />
            <Word
              word="Preview"
              means="The new version of a business's homepage that the system builds out of their own photos and words, free, to show them what they could have. The link stops working after seven days on purpose."
            />
            <Word
              word="Opens"
              means="How many times they have looked at that preview. Three or four opens is a strong signal — ring them."
            />
            <Word
              word="The scan"
              means="The system reading their website and writing down what is wrong with it."
            />
            <Word
              word="Unsubscribed"
              means="They asked not to be contacted. Nothing is ever sent again and they must not be rung either."
            />
          </div>
        </Part>

        <Part id="help" title="If something looks wrong">
          <p className="text-sm leading-relaxed text-muted">
            Tell Walid. Do not guess, and do not work around it — if a number does not look right,
            or a business appears twice, or a page will not load, it is worth thirty seconds of
            somebody looking at it properly. Everything here is written down somewhere and can be
            checked.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Everything you do on these pages is recorded against your own name, which is normal and
            is mostly so that your work can be seen rather than anybody checking up on you.
          </p>
          <p className="mt-4 text-xs text-muted">
            {siteConfig.name} &middot; {siteConfig.url.replace(/^https?:\/\//, "")}
          </p>
        </Part>
      </div>
    </div>
  );
}
