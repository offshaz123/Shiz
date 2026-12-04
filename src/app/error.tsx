"use client";

import { useEffect } from "react";
import Link from "next/link";
import { siteConfig, whatsappHref } from "@/lib/site-config";

/**
 * What a visitor sees when the page itself breaks.
 *
 * Different from the 404 next door, and the difference matters. A 404
 * means they asked for something that is not here, which is nobody's
 * emergency. This means we broke something while they were looking at
 * it — so it says that plainly, and it gives them a way to reach a
 * person rather than leaving them to decide whether the whole business
 * is broken.
 *
 * It takes nothing from the server and renders no detail of the fault.
 * An error page that prints a stack trace tells a stranger the shape of
 * the code underneath, and tells the visitor nothing they can use.
 *
 * The retry button is the first thing because most of what reaches this
 * page is transient — a database that blinked, a request that timed out
 * — and trying again genuinely works more often than not.
 */

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Into the server log where somebody can find it, with the digest
    // Next.js assigns, which is the only way to tie this visitor's
    // screen to a line in the log.
    console.error("Page failed:", error.digest ?? "(no digest)", error.message);
  }, [error]);

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="brand-gradient-bg pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-28">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
          Something went wrong
        </span>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          That one is on us
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          This page did not load properly. It is usually temporary, so trying again is worth a
          go. If it keeps happening we would genuinely like to know &mdash; it means something is
          broken that we cannot see.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="brand-gradient-bg inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-transform hover:scale-[1.02]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-brand-pink/60"
          >
            Back to the homepage
          </Link>
        </div>

        <div className="mt-14 border-t border-border pt-10">
          <h2 className="text-sm font-semibold text-foreground">
            If you were in the middle of something
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Ring or message and we will pick it up from there. Nothing you had filled in has been
            sent, so it is worth saying what you were trying to do.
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

          {/* The one technical detail worth showing: it is what we would
              ask for if they rang, and it is meaningless to anybody
              else. */}
          {error.digest && (
            <p className="mt-5 text-xs text-muted">
              If you do get in touch, this reference helps us find it:{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-foreground">
                {error.digest}
              </code>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
