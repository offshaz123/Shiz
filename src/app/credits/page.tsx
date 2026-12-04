import type { Metadata } from "next";
import Link from "next/link";
import { allCredits, photoUrl } from "@/content/site-photos";

/**
 * Who took the photographs on this site.
 *
 * Unsplash's API terms ask for the photographer to be credited with a link
 * back to their profile and to Unsplash, wherever their work is used. A
 * credit line under every picture would be noise on a sales page, so they
 * are all gathered here and linked from the footer, which is the way the
 * terms suggest and the way most sites do it.
 *
 * The list is generated from the same file the pages read, so a photograph
 * cannot end up on the site without its credit appearing here.
 */

export const metadata: Metadata = {
  title: "Photo credits | Shaz Marketing Group",
  description:
    "The photographers whose work appears on this site, and where to find more of it.",
  // Nothing here needs to compete in search, and it should not.
  robots: { index: false, follow: true },
};

export default function Credits() {
  const credits = allCredits();

  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-20">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Photo credits
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        The photographs on this site are by the people below, published on{" "}
        <a
          href="https://unsplash.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-brand-pink hover:underline"
        >
          Unsplash
        </a>
        . Our own work — the campaign results, the screens and the numbers — is
        ours, and is never a stock photograph.
      </p>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2">
        {credits.map((photo) => (
          <li
            key={photo.id}
            className="overflow-hidden rounded-2xl border border-border bg-surface"
          >
            {/* eslint-disable-next-line @next/next/no-img-element --
                served straight from Unsplash's CDN, as their terms ask. */}
            <img
              src={photoUrl(photo, 480, 300)}
              alt={photo.alt}
              width={480}
              height={300}
              loading="lazy"
              decoding="async"
              className="h-40 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-sm text-muted">{photo.alt}</p>
              <p className="mt-2 text-sm font-semibold text-foreground">
                <a
                  href={`https://unsplash.com/@${photo.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-pink hover:underline"
                >
                  {photo.by}
                </a>
              </p>
              <a
                href={`https://unsplash.com/photos/${photo.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs text-muted hover:text-brand-pink hover:underline"
              >
                View on Unsplash →
              </a>
            </div>
          </li>
        ))}
      </ul>

      <Link
        href="/"
        className="mt-12 inline-flex text-sm font-semibold text-brand-pink hover:underline"
      >
        ← Back to the homepage
      </Link>
    </div>
  );
}
