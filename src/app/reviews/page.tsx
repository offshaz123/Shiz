import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ReviewForm } from "@/components/ReviewForm";
import { ReviewWall, type WallReview } from "@/components/ReviewWall";
import { Stars } from "@/components/Stars";
import { isDbConfigured } from "@/lib/db";
import { listAllApprovedReviews, reviewTopics } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: "Read what PlatedUp customers say about our number plates and our service. Real reviews from real customers.",
  alternates: { canonical: "/reviews" },
};

// Re-check for newly approved reviews every few minutes.
export const revalidate = 300;

async function load(): Promise<WallReview[]> {
  if (!isDbConfigured()) return [];
  try {
    const rows = await listAllApprovedReviews();
    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      rating: r.rating,
      body: r.body,
      verified: Boolean(r.verified),
      source: r.source ?? "",
      ...reviewTopics(r.body),
    }));
  } catch (err) {
    console.error("Loading reviews failed", err);
    return [];
  }
}

export default async function ReviewsPage() {
  const reviews = await load();
  const average = reviews.length ? reviews.reduce((n, r) => n + r.rating, 0) / reviews.length : 0;
  return (
    <>
      <PageHero eyebrow="Reviews" title="What Our Customers Say" />
      <div className="mx-auto -mt-4 max-w-7xl px-4 pb-20 sm:px-6">
        {reviews.length > 0 && (
          <p className="mb-6 flex items-center justify-center gap-2 text-muted">
            <Stars rating={average} className="h-5 w-5" />
            <span>
              <strong className="text-ink">{average.toFixed(1)}</strong> from {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </span>
          </p>
        )}
        <div className="mb-6 flex flex-wrap justify-center gap-3">
          <Link href="/design" className="btn btn-gold">
            Design my plates
          </Link>
          <a href="#write" className="btn btn-white border border-line">
            Write a review
          </a>
        </div>
        {reviews.length > 0 ? (
          <ReviewWall reviews={reviews} />
        ) : (
          <p className="text-center text-muted">Be the first to leave a review below.</p>
        )}
        <div id="write" className="mt-10 scroll-mt-28">
          <ReviewForm />
        </div>
        <p className="mt-8 text-center">
          <Link href="/design" className="btn btn-dark">
            Design my plates
          </Link>
        </p>
      </div>
    </>
  );
}
