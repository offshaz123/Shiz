import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import Image from "next/image";
import { PhotoStrip } from "@/components/PhotoStrip";
import { sitePhotos } from "@/content/site-photos";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/content/services";
import { LeadForm } from "@/components/LeadForm";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/StructuredData";
import { siteConfig } from "@/lib/site-config";
import { ogImage } from "@/lib/seo";
import { ServiceDemo } from "@/components/ServiceDemos";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      images: [ogImage],
      title: `${service.name} | ${siteConfig.name}`,
      description: service.metaDescription,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: service.name, url: `/services/${service.slug}` },
        ]}
      />
      <ServiceJsonLd
        name={service.name}
        description={service.metaDescription}
        path={`/services/${service.slug}`}
        offer={
          service.pricing && /\d/.test(service.pricing.headline)
            ? { price: service.pricing.headline, note: service.pricing.note }
            : undefined
        }
      />

      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="brand-gradient-bg pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        />
        {/* Two columns rather than three stacked blocks. The working picture
            used to be a section of its own below this one, which made the
            page longer to say the same thing. Beside the words it reads as
            one idea, and the page is shorter than before it existed. */}
        {/* [&>*]:min-w-0 for the same reason as the homepage hero: a grid
            item will not shrink below the intrinsic width of its content
            unless told it may, so something wide in the right-hand column
            pushed this heading and its paragraph past the right edge of a
            phone, where they were quietly cut off. */}
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-20 sm:px-8 sm:pt-24 lg:grid-cols-[1fr_0.95fr] [&>*]:min-w-0">
          <div className="text-center lg:text-left">
          <Link href="/services" className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-pink hover:underline">
            ← All services
          </Link>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-6 text-lg text-muted">{service.intro}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/walid"
              className="brand-gradient-bg inline-block rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-transform hover:scale-[1.03]"
            >
              Talk To Walid About This
            </Link>
          </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#121218] p-6 sm:p-7">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-pink">
              What it looks like working
            </p>
            <ServiceDemo slug={service.slug} />
          </div>
        </div>
      </section>

      {/* The trade this service is for, before any of the detail. Every
          service name here is an abstraction — nobody has ever wanted
          "CRM & automation" — and the picture is what says who it is for.
          No caption: the "Who it's for" card a little further down says it
          in words, and the first version printed both, one above the
          other, in the same wording. */}
      <PhotoStrip photo={sitePhotos[service.photo]} />

      {/* Capped at the asset's native width so it never upscales and softens. */}
      {service.image && (
        <section className="mx-auto max-w-xl px-5 pt-16 sm:px-8">
          <div className="brand-gradient-bg rounded-[26px] p-[1.5px] shadow-2xl shadow-black/20">
            <div className="overflow-hidden rounded-[25px] bg-background">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                width={service.image.width}
                height={service.image.height}
                className="h-full w-full object-cover"
                sizes="(min-width: 640px) 576px, 100vw"
              />
            </div>
          </div>
        </section>
      )}

      <Reveal>
      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-[4.5rem]">
        <div className="rounded-2xl border border-border bg-surface p-7 sm:p-9">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-pink">
            Who it&apos;s for
          </h2>
          <p className="mt-3 text-lg text-foreground">{service.whoFor}</p>
        </div>

        <h2 className="mt-16 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          What&apos;s included
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {service.includes.map((item) => (
            <div key={item.title} className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>

        {service.pricing && (
          <div className="mt-16 rounded-3xl border border-brand-pink/35 bg-surface p-7 sm:p-9">
            <div className="sm:flex sm:items-start sm:justify-between sm:gap-8">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-pink">
                  What it costs
                </h2>
                <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
                  {service.pricing.headline}
                </p>
              </div>
              <Link
                href={`/pricing#${service.pricing.anchor}`}
                className="brand-gradient-bg mt-6 inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-transform hover:scale-[1.02] sm:mt-1"
              >
                See What&apos;s Included
              </Link>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              {service.pricing.note}
            </p>
          </div>
        )}

        {service.readMore && (
          <p className="mt-10 text-sm text-muted">
            Worth reading:{" "}
            <Link href={service.readMore.href} className="font-semibold text-brand-pink hover:underline">
              {service.readMore.label} →
            </Link>
          </p>
        )}
      </section>
      </Reveal>

      <Reveal>
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-[4.5rem]">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Want to know what we&apos;d do for you?
            </h2>
            <p className="mt-4 text-muted">
              Tell us about your business and we&apos;ll come back with what we&apos;d actually
              run, and what it would cost. No charge and no obligation.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-xl">
            <LeadForm compact source={`Service page: ${service.name}`} />
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-[4.5rem]">
        <h2 className="text-xl font-bold text-foreground">Other services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((other) => (
            <Link
              key={other.slug}
              href={`/services/${other.slug}`}
              className="rounded-xl border border-border bg-surface px-5 py-4 text-sm font-semibold text-foreground transition-colors hover:border-brand-pink/45 hover:text-brand-pink"
            >
              {other.name} →
            </Link>
          ))}
        </div>
      </section>
      </Reveal>
    </div>
  );
}
