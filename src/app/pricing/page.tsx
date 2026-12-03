import { CurrencyProvider, CurrencySwitch, Price } from "@/components/CurrencySwitch";
import { headers } from "next/headers";
import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { PricingSection } from "@/components/PricingSection";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/StructuredData";
import { siteConfig } from "@/lib/site-config";
import { StartProjectCta } from "@/components/StartProjectCta";
import { pricingGroups } from "@/content/pricing";
import { ogImage } from "@/lib/seo";

const description =
  "Meta ads from £499/month, Google Ads at a flat £600 including the landing page and tracking, SEO from £350 and websites from £300. No setup fees, no hidden extras.";

export const metadata: Metadata = {
  title: "Pricing",
  description,
  alternates: { canonical: "/pricing" },
  openGraph: {
      images: [ogImage],
    title: "Pricing | Shaz Marketing Group",
    description,
  },
};

const faqs = [
  {
    question: "Is ad spend included in the price?",
    answer:
      "No. The plan price covers our management, the build and the platform. Ad spend is separate and paid directly to Meta or Google, so you always know exactly what's going to advertising versus what's going to us.",
  },
  {
    question: "What does the £600 Google Ads price actually include?",
    answer:
      "The account build, the keyword research, the campaigns, a landing page built for the campaign, conversion and call tracking, a CRM if you need somewhere for the leads to land, and monthly optimisation where we rewrite ads, move budget and cut out the keywords wasting your money. There's no separate setup fee and no add-ons.",
  },
  {
    question: "Why does SEO have a minimum term when the ads don't?",
    answer:
      "Because SEO takes months to show. The first month is groundwork, the results land later. A minimum term means you don't pay for the foundations and then leave before they've done anything for you. Ads work quickly, so they run month to month.",
  },
  {
    question: "Can you guarantee I'll rank number one on Google?",
    answer:
      "No, and nobody honest can. Google doesn't sell positions in the organic results and anyone promising you one is either guessing or lying. What we guarantee is the work, done every month, reported clearly enough that you can see it happening.",
  },
  {
    question: "How much is social media management?",
    answer:
      "It depends on how many platforms you want covered and how often you want posting, so we quote it on the call rather than putting a package on the page. Tell us what you need and you'll get a straight number.",
  },
  {
    question: "Is there a long-term contract?",
    answer:
      "Not on the ad plans. Meta and Google Ads run monthly and you can cancel anytime. SEO runs on a 3 or 6 month minimum term depending on the plan, and we tell you that up front rather than burying it.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Yes. Move up or down as your business changes, or run more than one service together. Most clients start with one and add the second once the first is paying for itself.",
  },
  {
    question: "How much is a website?",
    answer:
      "From £300 as a one-off, not a monthly fee. A simple few-page site sits at the starting price and it goes up depending on how many pages you want and what needs building into them. Hosting is separate at roughly £10 to £30 a month, set up in your name so you own the site outright. If you're on an ad plan, a campaign landing page is already included, so you only need this if you want a full site.",
  },
  {
    question: "Do you charge a setup fee?",
    answer:
      "No. What's on this page is what you pay. A website built from scratch is a separate one-off from £300, and we'll quote it before we start, never after.",
  },
];

export default async function PricingPage() {
  // The CDN's guess at where they are, used once to pick the starting
  // currency. A guess, so the switch is always there and a choice
  // always wins — a British visitor on an American VPN is one tap from
  // the prices they actually pay.
  const country =
    (await headers()).get("cf-ipcountry") ??
    (await headers()).get("x-vercel-ip-country") ??
    null;

  return (
    <CurrencyProvider country={country}>
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Pricing", url: `${siteConfig.url}/pricing` },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="brand-gradient-bg pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
            Pricing
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            What it costs, on the page
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            No &ldquo;request a quote&rdquo; on everything, no setup fee that appears after
            you&apos;ve said yes. Here&apos;s what we charge and what you get for it. Ad spend is
            always separate from our fee, and we&apos;ll tell you what to budget before you commit
            to anything.
          </p>

          {/* The switch sits with the prices rather than in the header:
              it is only meaningful on this page, and a currency control
              in the nav on a page with no prices is a puzzle. */}
          <div className="mt-8 flex justify-center">
            <CurrencySwitch />
          </div>

          <nav className="mt-10 flex flex-wrap justify-center gap-2.5">
            {pricingGroups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-brand-pink/60"
              >
                {group.eyebrow}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {pricingGroups.map((group, i) => (
        <Reveal key={group.id}>
          <PricingSection
            group={group}
            className={i % 2 === 1 ? "border-t border-border bg-surface" : "border-t border-border"}
          />
        </Reveal>
      ))}

      {/* FAQ */}
      <Reveal>
      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
              FAQs
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Pricing questions
            </h2>
          </div>
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-border bg-surface p-6">
                {/* The questions and answers quote prices in prose —
                    "the £600 Google Ads price", "roughly £10 to £30 a
                    month". Converting the cards and leaving these in
                    pounds would have the page contradict itself
                    halfway down. */}
                <h3 className="text-base font-semibold text-foreground">
                  <Price>{faq.question}</Price>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  <Price>{faq.answer}</Price>
                </p>
              </div>
            ))}
          </div>
        </div>
        <FaqJsonLd items={faqs} />
      </section>
      </Reveal>

      <StartProjectCta />
    </div>
    </CurrencyProvider>
  );
}
