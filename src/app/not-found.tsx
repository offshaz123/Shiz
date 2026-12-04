import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { siteConfig, whatsappHref } from "@/lib/site-config";

/**
 * The page somebody lands on when the address is wrong.
 *
 * Until now this was Next.js's own: the words "404: This page could not
 * be found." in black on white, no header, no footer, no way onwards.
 * On a marketing site that is the worst page to leave as a default —
 * the people who see it arrived from an old link, a typo or a search
 * result that has gone stale, which means they were looking for
 * something, and the page they got gave them nowhere to go but back.
 *
 * So: the site's own header and footer come with the layout, and the
 * middle is the few things a lost visitor most likely wanted. The
 * services are listed because a dead link on this site is usually a
 * service page that moved, and the phone number is there because
 * somebody who cannot find what they want will ring if ringing is
 * easy.
 *
 * Deliberately not an apology. "Oops! Something went wrong!" tells
 * them nothing they had not worked out.
 */

export const metadata: Metadata = {
  title: "Page not found",
  // A 404 that gets indexed is a 404 that shows up in search results.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="brand-gradient-bg pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-28">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
          404
        </span>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          That page isn&rsquo;t here
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Either the address has a typo in it, or the page moved and something is still
          pointing at the old one. Here is where most people were heading.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="brand-gradient-bg inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-transform hover:scale-[1.02]"
          >
            Back to the homepage
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand-pink/60"
          >
            Talk to someone
          </Link>
        </div>

        {/* A dead link on this site is nearly always a service page that
            moved, so the list of them is the single most useful thing
            that can go here. */}
        <div className="mt-14 border-t border-border pt-10">
          <h2 className="text-sm font-semibold text-foreground">What we do</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-muted transition-colors hover:text-brand-pink"
                >
                  {service.name} &rarr;
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 border-t border-border pt-10">
          <h2 className="text-sm font-semibold text-foreground">Or just ask</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            If you were looking for something specific and cannot find it, it is quicker to ask
            than to hunt.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="font-semibold text-foreground underline underline-offset-4"
            >
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={whatsappHref}
              className="font-semibold text-foreground underline underline-offset-4"
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-foreground underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
