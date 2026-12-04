import { photoUrl, photoSrcSet, type SitePhoto } from "@/content/site-photos";

/**
 * A wide photograph across the page, with a line of words over it.
 *
 * PhotoBand's job is to put a photograph behind a whole section. This one
 * is smaller and more literal: a single picture of the kind of business a
 * page is about, sitting between the headline and the detail, where a
 * visitor who has just arrived is deciding whether this page is for them.
 *
 * It fades into the page colour at the top and bottom rather than sitting
 * in a box, so it reads as part of the page rather than as a stock photo
 * somebody dropped in — which is exactly what it would look like squared
 * off with a border.
 */
export function PhotoStrip({
  photo,
  caption,
  className = "",
}: {
  photo: SitePhoto;
  /** One short line over the picture. Omit for a picture on its own. */
  caption?: string;
  className?: string;
}) {
  return (
    <div className={`relative isolate h-56 overflow-hidden sm:h-72 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element --
          served from Unsplash's CDN, which already resizes and already
          negotiates AVIF/WebP. See CardPhoto for the full reasoning. */}
      <img
        src={photoUrl(photo, 1600, 520)}
        srcSet={photoSrcSet(photo, [640, 1024, 1600, 2000], 0.33)}
        sizes="100vw"
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full select-none object-cover"
      />

      {/* Into the page at top and bottom, and darker towards the bottom so
          the caption has something solid under it. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/25 to-background"
      />

      {caption && (
        <div className="relative flex h-full items-end justify-center px-5 pb-6 sm:pb-8">
          <p className="max-w-2xl text-center text-sm font-medium text-muted sm:text-base">
            {caption}
          </p>
        </div>
      )}
    </div>
  );
}
