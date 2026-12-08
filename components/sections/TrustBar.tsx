import { CheckCircle2 } from "lucide-react";
import type { Review } from "@/data/reviews";
import { isGoogleRating, safeWebUrl } from "@/lib/cms/fields";
import { readSite } from "@/lib/cms/public";

/** Shows published review statistics or the remaining photo documentation commitment. */
export default async function TrustBar({ reviews }: { reviews: Review[] }) {
  const { trust, trustText, googleRating, googleProfileUrl } = await readSite();
  const showsGoogleRating = isGoogleRating(googleRating) && safeWebUrl(googleProfileUrl);
  const rating = reviews.length && !showsGoogleRating
    ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
    : null;
  const labels = [
    rating ? `${rating} out of 5 · ${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}` : trust.photoEvidence && trustText.photoEvidence,
  ].filter((label): label is string => Boolean(label));

  if (!labels.length) return null;
  return (
    <ul aria-label="Reviews and project documentation" className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5">
      {labels.map(label => (
        <li key={label} className="flex items-center gap-2 text-sm font-semibold text-copy sm:text-base">
          <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-accent" />
          {label}
        </li>
      ))}
    </ul>
  );
}
