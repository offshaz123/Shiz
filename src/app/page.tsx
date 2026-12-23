import { ScrollReveal } from "@/components/ScrollReveal";
import { loadPriceChanges } from "@/lib/prices";
import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { TrustBadges } from "@/components/TrustBadges";
import { ReviewsSection } from "@/components/ReviewsSection";
import { RatingBadge } from "@/components/RatingBadge";
import { ChristmasGifts } from "@/components/ChristmasGifts";
import { LiveSaleBanner } from "@/components/LiveSaleBanner";
import { PlatePreview } from "@/components/PlatePreview";
import { HeroPlate } from "@/components/HeroPlate";
import { WorkshopSlideshow } from "@/components/WorkshopSlideshow";
import { HeroOffersSide, HeroOffersTicker } from "@/components/HeroOffers";
import { type PlateConfig, changeDay, defaultConfig, lastDayBefore, money, sizePrice, sizes, styles, upcomingPrice } from "@/lib/plates";
import { site } from "@/lib/site";

const features = [
  {
    title: "Free Delivery From £39.99",
    text: `Tracked UK delivery · same day dispatch before ${site.dispatchCutoff}`,
    icon: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  },
  {
    title: "Premium & Road Legal",
    text: "Made to BS AU 145e by a DVLA registered supplier",
    icon: "M12 2 4 5v6c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V5l-8-3Z",
  },
  {
    title: "Handcrafted In-House",
    text: "Made and checked by hand in our Barking workshop",
    icon: "M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  },
];

const showcase: (Partial<PlateConfig> & { caption: string })[] = [
  { reg: "PL24 TED", style: "4d-5mm", badge: "uk", caption: "4D 5MM with UK Flag" },
  { reg: "G0 LDY", style: "7mm-gel", border: "black", caption: "7M Gel with black border" },
  { reg: "EV24 VLT", style: "4d-3mm", badge: "green", caption: "4D 3MM with Green Strip" },
  { reg: "EN07 UPS", style: "3d-gel", badge: "eng", caption: "3D Gel with England flag" },
];

// The cheapest plate in a size: the first style, as a pair (one plate for bikes).
// Show plates in other fonts (homepage "Your Name, Any Font").
const fontShowcase: (Partial<PlateConfig> & { reg: string; caption: string })[] = [
  { type: "show", reg: "SOPHIE", font: "times", which: "front", caption: "Times New Roman, white" },
  { type: "show", reg: "BOSS", font: "arial-black", style: "3d-gel", caption: "Arial Black, 3D gel" },
  { type: "show", reg: "NO 7", font: "cambria", which: "front", style: "4d-3mm", caption: "Cambria, 4D house sign" },
  { type: "show", reg: "MANCAVE", font: "celtic", caption: "Celtic, yellow" },
];

function fromPrice(config: Partial<PlateConfig>) {
  const size = sizes.find((z) => z.id === (config.size ?? "standard")) ?? sizes[0];
  return `${money(sizePrice(styles[0], size, size.rearOnly ? "rear" : "pair"))} ${size.rearOnly ? "a plate" : "a pair"}`;
}

// The plate sizes, each shown to scale with an example registration.
const sizeShowcase: { title: string; text: string; href: string; config: Partial<PlateConfig> }[] = [
  { title: "Standard Car", text: "520 × 111mm. Fits most cars.", href: "/design", config: { reg: "AB12 CDE", style: "3d-gel" } },
  { title: "Hex Plates", text: "Cut to your registration, 4 to 7 characters.", href: "/design?size=hex5", config: { reg: "K1 NGS", style: "5mm-gel", size: "hex5" } },
  { title: "Motorbike", text: "9 × 7 in, two lines, rear plate.", href: "/design?size=motorbike", config: { reg: "MT23 BKE", style: "4d-5mm", size: "motorbike" } },
  { title: "4x4 / Import", text: "11 × 8 in square plate, two lines.", href: "/design?size=square", config: { reg: "LR70 VER", style: "7mm-gel", size: "square" } },
];

const hexShowcase: (Partial<PlateConfig> & { caption: string })[] = [
  { reg: "MAX 1", size: "hex4", style: "4d-3mm", caption: "Hex 4 · 4D 3MM" },
  { reg: "K1 NGS", size: "hex5", style: "7mm-gel", caption: "Hex 5 · 7M Gel" },
  { reg: "B16 BOY", size: "hex6", style: "3d-gel", caption: "Hex 6 · 3D Gel" },
  { reg: "PL24 TED", size: "hex7", style: "4d-5mm", caption: "Hex 7 · 4D 5MM" },
];

// Re-check for newly approved reviews every few minutes.
export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "Premium 3D Gel & 4D Number Plates | PlatedUp" },
  description:
    "Design premium road-legal 3D gel and 4D number plates and show plates online. Handcrafted in Barking, East London. Same day dispatch, free delivery from £39.99.",
  alternates: { canonical: "/" },
};

// Tells Google who we are and where the workshop is.
const business = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": `${site.url}/#business`,
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/email/logo.png`,
  image: `${site.url}/hero/supercar.jpg`,
  email: site.email,
  telephone: `+${site.whatsapp}`,
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Barking",
    addressRegion: "Essex",
    postalCode: site.postcode,
    addressCountry: "GB",
  },
  areaServed: { "@type": "Country", name: "United Kingdom" },
  sameAs: [site.instagram],
};
const website = { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url };

export default async function Home() {
  await loadPriceChanges();
  const launchStyles = styles.flatMap((style) => {
    const next = upcomingPrice(style.id);
    return next ? [{ style, next }] : [];
  });
  const firstRise = Math.min(...launchStyles.map((l) => l.next.startsAt));
  return (
    <>
      <JsonLd data={business} />
      <JsonLd data={website} />
      {/* Hero */}
      <ScrollReveal />
      <section data-hero className="relative overflow-hidden bg-[#0b0906] text-white">
        <Image
          src="/hero/supercar.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-drift object-cover object-center"
        />
        {/* Darken the photo so the writing stays easy to read, with a warm gold glow. */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />
        <div
          aria-hidden
          className="hero-glow pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#f2dc93] opacity-15 blur-3xl"
        />
        {/* A soft gold light sweeping across now and then. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="hero-sweep absolute -inset-y-1/2 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#f6e6ae]/25 to-transparent blur-2xl" />
        </div>
        <HeroOffersSide />
        <div className="relative mx-auto max-w-5xl px-4 py-10 text-center sm:px-6 sm:py-24">
          <RatingBadge
            dark
            fallback={
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-semibold">
                ✦ Premium handcrafted plates · Free delivery from £39.99
              </span>
            }
          />
          <h1 className="mt-6 font-display text-5xl font-bold leading-[0.95] sm:text-7xl">
            UK Number Plates
            <br />
            <span className="text-[#f6e6ae]">Built to Perfection</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/90 sm:text-xl">
            Premium road-legal 3D gel &amp; 4D number plates, handcrafted and finished by hand.
          </p>

          <HeroOffersTicker />

          <div className="mt-5 sm:mt-8">
            <HeroPlate />
          </div>

          {/* Two clear routes: plates for the road, or show plates and gifts. */}
          <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-3">
            <Link href="/design" className="rounded-xl border border-white/30 bg-white/10 p-3 text-sm font-bold hover:bg-white/20">
              🚗 Road-legal plates
              <span className="block text-xs font-medium text-white/80">For your car, bike or van</span>
            </Link>
            <Link href="/design?type=show" className="rounded-xl border border-white/30 bg-white/10 p-3 text-sm font-bold hover:bg-white/20">
              🎁 Show plates &amp; gifts
              <span className="block text-xs font-medium text-white/80">Any name, any font</span>
            </Link>
          </div>

          {/* Three small badges on phones, full cards on bigger screens. */}
          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-3 gap-2 sm:mt-12 sm:gap-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border border-white/20 bg-white/10 p-3 sm:rounded-2xl sm:p-6">
                <span className="gold-bg mx-auto flex h-9 w-9 items-center justify-center rounded-lg sm:h-12 sm:w-12 sm:rounded-xl">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
                    <path d={f.icon} />
                  </svg>
                </span>
                <h2 className="mt-2 font-display text-sm font-bold leading-tight sm:mt-4 sm:text-xl">{f.title}</h2>
                <p className="mt-1 hidden text-sm text-white/80 sm:block">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LiveSaleBanner />

      {/* Trust strip */}
      <div className="border-b border-line bg-white py-5">
        <TrustBadges />
      </div>

      <ChristmasGifts />

      {/* Launch prices, until the day they go up. */}
      {launchStyles.length > 0 && (
        <section className="border-b border-line bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#fdecec] px-4 py-1.5 text-sm font-bold text-[#b42318]">
                Today&apos;s prices until {lastDayBefore(firstRise)}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Order Before Prices Go Up</h2>
              <p className="mx-auto mt-2 max-w-2xl text-muted">
                These plates go up on {changeDay(firstRise)}. Order by {lastDayBefore(firstRise)} to pay today&apos;s price.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {launchStyles.map(({ style, next }) => (
                <Link
                  key={style.id}
                  href={`/design?style=${style.id}`}
                  className="rounded-2xl border border-line bg-surface p-5 text-center transition-colors hover:border-[#b8901f]"
                >
                  <PlatePreview config={{ ...defaultConfig, reg: "PL24 TED", style: style.id }} side="rear" className="w-full drop-shadow-md" />
                  <p className="mt-4 font-display text-2xl font-bold">{style.name}</p>
                  <p className="mt-1">
                    <span className="gold-text font-display text-3xl font-bold">{money(style.pair)}</span>
                    <span className="text-muted"> a pair</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#b42318]">
                    Goes up to {money(next.pair)} on {changeDay(next.startsAt)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Real plates from the workshop: the words on the left, photos on the right. */}
      <section className="border-b border-line bg-white py-12 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2 md:gap-12">
          <div>
            <span className="inline-block rounded-full bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold">Made in our workshop</span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Real plates, made by hand in Barking</h2>
            
            <ul className="mt-4 space-y-1.5 text-sm">
              <li>✓ DVLA registered supplier, every road-legal plate made to BS AU 145e</li>
              <li>✓ Our name and postcode on every plate, as the law requires</li>
              <li>✓ Same day dispatch when you order before {site.dispatchCutoff} on a working day</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/design" className="btn btn-gold rounded-lg">
                Design Your Plates <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          {/* Real orders and the workshop, as one slideshow on the right. */}
          <WorkshopSlideshow
            slides={[
              { src: "/workshop/gel-8ldo-hand.jpg", caption: "3D Gel plates, ready to go out", alt: "A finished 3D Gel rear number plate held up in the PlatedUp workshop, with a front plate and a square 4x4 plate behind" },
              { src: "/workshop/gel-8ldo-square.jpg", caption: "Car and 4x4 / import plates", alt: "A 3D Gel car number plate and a square 4x4 / import plate on the workshop bench" },
              { src: "/workshop/3d-gel-pair.jpg", caption: "A 3D Gel pair, front and rear", alt: "A finished 3D Gel front and rear number plate pair held up in the PlatedUp workshop" },
              { src: "/workshop/4d-of5-shaz.jpg", caption: "A finished 7M Gel plate", alt: "A finished 7M Gel number plate with deep, glossy black letters on the workshop bench" },
              { src: "/workshop/side-3d-gel.jpg", caption: "3D Gel up close", alt: "Close-up side view of a PlatedUp 3D Gel plate showing the raised domed letters" },
              { src: "/workshop/side-3d-4d.jpg", caption: "3D Gel and 4D 3mm side by side", alt: "Side view of a 3D Gel plate above a 4D 3mm plate, showing the depth of the letters" },
              { src: "/workshop/side-4d.jpg", caption: "4D 3mm and 4D 5mm letters", alt: "Side view of 4D 3mm and 4D 5mm plates showing the raised acrylic letters" },
              { src: "/workshop/bench.jpg", caption: "Our bench in the workshop", alt: "The PlatedUp workbench with the plate press, letter trays and label printer" },
            ]}
          />
        </div>
      </section>

      {/* Hex plates */}
      <section className="bg-surface py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold">New</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Hex Number Plates</h2>
            <p className="mx-auto mt-2 max-w-2xl text-muted">Pointed ends · cut to your reg · road legal in every style</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
            {hexShowcase.map(({ caption, ...c }) => (
              <div key={c.reg} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                <div className="flex flex-1 items-center bg-surface-2/60 p-4 sm:p-5">
                  <PlatePreview config={{ ...defaultConfig, ...c }} side="rear" className="w-full drop-shadow-md" />
                </div>
                <p className="p-3 text-sm font-semibold sm:p-4">{caption}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/design?size=hex6" className="btn btn-gold">
              Design Your Hex Plate
            </Link>
            <Link href="/faqs" className="btn btn-white">
              Are hex plates legal?
            </Link>
          </div>
        </div>
      </section>

      {/* Show plates in any font */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold">Show plates</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Your Name, Any Font</h2>
            <ul className="mx-auto mt-3 grid max-w-xl gap-1 text-left text-muted sm:text-center">
              <li>✓ Pick from 15 fonts in the builder</li>
              <li>✓ For your bedroom, garage, house, man cave or a gift</li>
              <li>✓ Any words, names or dates, in every plate style</li>
            </ul>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
            {fontShowcase.map(({ caption, ...c }) => (
              <Link
                key={c.reg}
                href={`/design?type=show&reg=${encodeURIComponent(c.reg)}${c.font ? `&font=${c.font}` : ""}`}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex flex-1 items-center bg-surface-2/60 p-4 sm:p-5">
                  <PlatePreview config={{ ...defaultConfig, ...c }} side={c.which === "front" ? "front" : "rear"} className="w-full drop-shadow-md" />
                </div>
                <p className="p-3 text-sm font-semibold sm:p-4">{caption}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/design?type=show" className="btn btn-gold">
              Design Your Show Plate
            </Link>
          </div>
          <p className="mt-3 text-center text-xs text-muted">Show plates are not road legal: for display and off-road use only.</p>
        </div>
      </section>

      {/* Every size */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold">Every vehicle</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Plates for Cars, Bikes, 4x4s &amp; Imports</h2>
            <p className="mx-auto mt-2 max-w-2xl text-muted">Every size · every style · road legal</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
            {sizeShowcase.map(({ title, text, href, config }) => (
              <Link
                key={title}
                href={href}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-colors hover:border-[#b8901f]"
              >
                <div className="flex h-28 items-center justify-center bg-surface-2/60 p-3 sm:h-48 sm:p-5">
                  <PlatePreview
                    config={{ ...defaultConfig, ...config }}
                    side="rear"
                    className="h-full max-h-full w-full drop-shadow-md"
                    // Shown as big as the box allows, so the smaller sizes are easy to see.
                    style={{ maxWidth: "none" }}
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <p className="font-display text-lg font-bold sm:text-xl">{title}</p>
                  <p className="mt-1 hidden text-sm text-muted sm:block">{text}</p>
                  <p className="mt-2 text-sm font-semibold">From {fromPrice(config)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold">
              Popular Styles
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Plates That Stand Out</h2>
            <p className="mt-2 text-muted">A few of our most popular combinations.</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
            {showcase.map(({ caption, ...c }) => (
              <div key={c.reg} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                <div className="bg-surface p-3 sm:p-5">
                  <PlatePreview config={{ ...defaultConfig, ...c }} side="rear" className="w-full drop-shadow-md" />
                </div>
                <p className="p-3 text-xs font-semibold sm:p-4 sm:text-sm">{caption}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-muted">
            Tag us{" "}
            <a href={site.instagram} className="font-semibold text-gold">
              {site.instagramHandle}
            </a>{" "}
            to be featured!
          </p>
        </div>
      </section>

      <ReviewsSection />
    </>
  );
}
