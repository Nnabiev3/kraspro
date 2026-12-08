import { ArrowUpRight, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Review } from "@/data/reviews";
import { safeWebUrl } from "@/lib/cms/fields";
import { generalDefaults } from "@/lib/cms/settings";
import ReviewMonth from "./ReviewMonth";

/** Displays homeowner reviews supplied for publication. */
export default function ReviewsStrip({ reviews, googleProfileUrl }: { reviews: Review[]; googleProfileUrl: string }) {
  if (!reviews.length) return null;
  const profileUrl = safeWebUrl(googleProfileUrl) ? googleProfileUrl : generalDefaults.googleProfileUrl;
  return (
    <section aria-label="Homeowner reviews" className="bg-tint py-10 md:py-16">
      <Container>
        <SectionHeading title="Homeowner Reviews" />
        <ul className="mb-4 grid gap-4 sm:grid-cols-2 md:mb-6 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {reviews.slice(0, 6).map((review, index) => (
            <li key={`${review.date}-${review.name}-${index}`} className={`${index > 1 ? "hidden md:flex" : "flex"} flex-col rounded-2xl border border-line bg-panel p-4 sm:p-6`}>
              <span role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-1 text-accent">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star key={star} aria-hidden="true" className="size-4" fill={star < review.rating ? "currentColor" : "none"} />
                ))}
              </span>
              <blockquote className="my-3 text-copy">{review.text}</blockquote>
              <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line pt-3">
                <p className="font-semibold text-ink">{review.name}</p>
                <span className="text-sm text-muted"><ReviewMonth date={review.date} /></span>
              </div>
            </li>
          ))}
        </ul>
        {reviews.length > 2 && <a href="/reviews" className="mr-5 inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline underline-offset-4 md:hidden">Read More Reviews <ArrowUpRight aria-hidden="true" className="size-4" /></a>}
        <a href={profileUrl} className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline underline-offset-4">
          See all on Google <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </Container>
    </section>
  );
}
