import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Review } from "@/data/reviews";
import { isGoogleRating, safeWebUrl } from "@/lib/cms/fields";
import { generalDefaults } from "@/lib/cms/settings";
import ReviewSlider from "./ReviewSlider";
import ReviewMonth from "./ReviewMonth";
import ReviewText from "./ReviewText";

/** Displays homeowner reviews supplied for publication. */
export default function ReviewsStrip({ reviews, googleProfileUrl, googleRating }: {
  reviews: Review[];
  googleProfileUrl: string;
  googleRating: string;
}) {
  if (!reviews.length) return null;
  const profileUrl = safeWebUrl(googleProfileUrl) ? googleProfileUrl : generalDefaults.googleProfileUrl;
  return (
    <section id="homeowner-reviews" aria-label="Homeowner reviews" className="bg-tint py-10 md:py-16">
      <Container>
        <div className="home-reviews-heading">
          <SectionHeading title="Homeowner Reviews" />
          {isGoogleRating(googleRating) && (
            <p className="mb-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-ink md:hidden">
              <span aria-hidden="true" className="text-accent">★★★★★</span>
              {Number(googleRating).toFixed(1)} on Google
            </p>
          )}
        </div>
        <ReviewSlider>
          {reviews.slice(0, 6).map((review, index) => (
            <li key={`${review.date}-${review.name}-${index}`} className="flex min-w-0 flex-col rounded-2xl border border-line bg-panel p-4 sm:p-6">
              <span role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-1 text-accent">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star key={star} aria-hidden="true" className="size-4" fill={star < review.rating ? "currentColor" : "none"} />
                ))}
              </span>
              <ReviewText text={review.text} />
              <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line pt-3">
                <p className="font-semibold text-ink">{review.name}</p>
                <span className="text-sm text-muted"><ReviewMonth date={review.date} /></span>
              </div>
            </li>
          ))}
        </ReviewSlider>
        {reviews.length > 2 && <a href="/reviews" className="button-secondary mb-2 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-control font-semibold text-ink hover:bg-wash md:hidden">Read More Reviews <ArrowRight aria-hidden="true" className="size-4" /></a>}
        <a href={profileUrl} className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline underline-offset-4">
          See all on Google <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </Container>
    </section>
  );
}
