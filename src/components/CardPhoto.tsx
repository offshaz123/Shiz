import { photoUrl, photoSrcSet, type SitePhoto } from "@/content/site-photos";

/**
 * A photograph used as the surface of a card.
 *
 * The same problem as PhotoBand, one tenth the size: a photograph behind
 * words is usually worse than no photograph, because the detail and the
 * type fight and both lose. At card size it is worse still, since there is
 * nowhere for the eye to rest.
 *
 * What makes it work is that the picture is doing a different job here. It
 * is not illustrating the words, it is telling you at a glance which kind
 * of business the card is about — a barber's chairs, an engine, a hard hat
 * — which the eye reads long before it reads the heading. So it is held
 * well back, and it lifts under the pointer, which is the moment somebody
 * is actually looking at that one card rather than scanning the grid.
 *
 * Deliberately a plain <img> rather than next/image:
 *
 *  - Unsplash's CDN already resizes and already negotiates AVIF/WebP from
 *    the Accept header, so Next's optimiser would be a second resize of an
 *    already-right-sized picture.
 *  - It would also route every one of these through our own server. On
 *    shared hosting that is CPU we have not got, for no gain.
 *  - And their terms want the picture served from their CDN, which this
 *    does and a proxy does not.
 */
export function CardPhoto({
  photo,
  /** How present the picture is. Higher for a card with few words on it. */
  strength = "normal",
  className = "",
}: {
  photo: SitePhoto;
  strength?: "quiet" | "normal" | "loud";
  className?: string;
}) {
  const opacity =
    strength === "loud"
      ? "opacity-[0.50] group-hover:opacity-[0.64]"
      : strength === "quiet"
        ? "opacity-[0.20] group-hover:opacity-[0.32]"
        : "opacity-[0.32] group-hover:opacity-[0.44]";

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element --
          deliberate: Unsplash's CDN already resizes and already serves
          AVIF/WebP, their terms want the picture served from there, and
          next/image would route every one of these through our own server
          for no gain. See the note at the top of this file. */}
      <img
        src={photoUrl(photo, 640, 420)}
        srcSet={photoSrcSet(photo, [320, 480, 640, 900], 0.66)}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={`pointer-events-none absolute inset-0 -z-20 h-full w-full select-none object-cover transition-opacity duration-500 ${opacity} ${className}`}
      />
      {/* Solid under the words, clearing towards the top, so the heading
          and body always have something to sit on however busy the
          photograph behind them turns out to be. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-surface via-surface/88 to-surface/40"
      />
    </>
  );
}
