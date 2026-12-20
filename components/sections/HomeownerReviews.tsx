import { readGeneral, readReviews } from "@/lib/cms/public";
import ReviewsStrip from "./ReviewsStrip";

export default async function HomeownerReviews() {
  const content = await readReviews();
  if (!content.reviewBlockEnabled || !content.reviews.length) return null;
  const general = await readGeneral();
  const recent = [...content.reviews].sort((a, b) => b.date.localeCompare(a.date));

  return <ReviewsStrip
    reviews={recent}
    googleProfileUrl={general.googleProfileUrl}
    googleRating={general.googleRating}
    title={content.reviewBlockTitle}
    profileLinkLabel={content.reviewBlockLinkLabel}
    autoplay={content.reviewBlockAutoplay}
    googleOnly
  />;
}