import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import { isConfirmed } from "@/data/site";
import type { Review } from "@/data/reviews";
import { readSite } from "@/lib/cms/public";

/** Shows published review statistics or the remaining photo documentation commitment. */
export default async function TrustBar({ reviews }: { reviews: Review[] }) {
  const { trust, trustText, licenseNumber } = await readSite();
  const rating = reviews.length
    ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
    : null;
  const labels = [
    trust.licensed && !isConfirmed(licenseNumber.trim()) && trustText.licensed,
    rating ? `${rating} out of 5 · ${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}` : trust.photoEvidence && trustText.photoEvidence,
  ].filter((label): label is string => Boolean(label));

  if (!labels.length) return null;
  return (
    <section aria-label="Reviews and project documentation" className="border-b border-line bg-canvas py-5 sm:py-6">
      <Container>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {labels.map(label => (
            <li key={label} className="flex items-center gap-2 text-sm font-semibold text-white sm:text-base">
              <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-accent" />
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
