import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Review } from "@/data/reviews";
import { isGoogleRating, safeWebUrl } from "@/lib/cms/fields";
import { generalDefaults } from "@/lib/cms/settings";
import ReviewSlider from "./ReviewSlider";
import ReviewMonth from "./ReviewMonth";
import ReviewText from "./ReviewText";
import ReviewerAvatar from "./ReviewerAvatar";

/** Displays homeowner reviews supplied for publication. */
export default function ReviewsStrip({ reviews, googleProfileUrl, googleRating, googleReviewCount, googleOnly = false, title = "Homeowner Reviews", profileLinkLabel, autoplay = true }: {
  reviews: Review[];
  googleProfileUrl: string;
  googleRating: string;
  googleReviewCount?: number;
  googleOnly?: boolean;
  title?: string;
  profileLinkLabel?: string;
  autoplay?: boolean;
}) {
  if (!reviews.length) return null;
  const profileUrl = safeWebUrl(googleProfileUrl) ? googleProfileUrl : generalDefaults.googleProfileUrl;
  return (
    <section id="homeowner-reviews" aria-label={title} className={googleOnly ? "kraspro-review-section scroll-mt-24 py-10 md:py-16" : "bg-tint py-10 md:py-16"}>
      <Container>
        <div className="home-reviews-heading">
          <SectionHeading title={title} />
          {isGoogleRating(googleRating) && (
            <p className={"mb-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-ink" + (googleOnly ? "" : " md:hidden")}>
              <span aria-hidden="true" className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }, (_, i) => <Star key={i} size={14} fill={i + 1 <= Math.round(Number(googleRating)) ? "currentColor" : "none"} />)}
              </span>
              {Number(googleRating).toFixed(1)} on Google
              {googleReviewCount !== undefined && <span className="text-muted">({googleReviewCount} reviews)</span>}
            </p>
          )}
        </div>
        <ReviewSlider allSizes={googleOnly} autoplay={autoplay}>
          {reviews.slice(0, 6).map((review, index) => (
            googleOnly ? (
              <li key={review.date + "-" + review.name + "-" + index} className="kraspro-review-card">
                <div className="kraspro-review-card-avatar">
                  <ReviewerAvatar name={review.name} photoUrl={review.photoUrl} />
                </div>
                <p className="kraspro-review-author">{review.name}</p>
                <span className="text-sm text-muted"><ReviewMonth date={review.date} /></span>
                <span role="img" aria-label={review.rating + " out of 5 stars"} className="kraspro-review-stars">
                  {Array.from({ length: 5 }, (_, star) => (
                    <Star key={star} aria-hidden="true" size={20} fill={star < review.rating ? "currentColor" : "none"} />
                  ))}
                </span>
                {review.text && <ReviewText text={review.text} compact />}
              </li>
            ) : (
            <li key={`${review.date}-${review.name}-${index}`} className="flex min-w-0 flex-col rounded-2xl border border-line bg-panel p-4 sm:p-6">
              <span role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-1 text-accent">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star key={star} aria-hidden="true" className="size-4" fill={star < review.rating ? "currentColor" : "none"} />
                ))}
              </span>
              {review.text && <ReviewText text={review.text} />}
              <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line pt-3">
                <p className="flex items-center gap-2.5 font-semibold text-ink">
                  <span>{review.name}</span>
                </p>
                <span className="text-sm text-muted"><ReviewMonth date={review.date} /></span>
              </div>
            </li>
            )
          ))}
        </ReviewSlider>
        {!googleOnly && reviews.length > 2 && <Link href="/reviews" prefetch={false} className="button-secondary mb-2 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-control font-semibold text-ink hover:bg-wash md:hidden">Read More Reviews <ArrowRight aria-hidden="true" className="size-4" /></Link>}
        <a href={profileUrl} className={"inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline underline-offset-4" + (googleOnly ? " kraspro-review-profile" : "")}>
          {profileLinkLabel ?? (googleOnly ? "See all reviews on Google" : "See all on Google")} <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </Container>
    </section>
  );
}
