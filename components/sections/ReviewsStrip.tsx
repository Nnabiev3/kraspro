import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Review } from "@/data/reviews";

/** Displays homeowner reviews supplied for publication. */
export default function ReviewsStrip({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) return null;
  return (
    <section aria-label="Homeowner reviews" className="bg-tint py-10 md:py-16">
      <Container>
        <SectionHeading title="Homeowner Reviews" />
        <ul className="mb-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {reviews.slice(0, 3).map((review, index) => (
            <li key={`${review.date}-${review.name}-${index}`} className="flex flex-col rounded-2xl border border-line bg-panel p-5 sm:p-6">
              <p className="font-semibold text-accent">{review.rating} out of 5</p>
              <blockquote className="my-3 text-copy">{review.text}</blockquote>
              <p className="mt-auto font-semibold text-ink">{review.name}</p>
            </li>
          ))}
        </ul>
        <Button href="/reviews" variant="secondary">Read All Reviews</Button>
      </Container>
    </section>
  );
}
