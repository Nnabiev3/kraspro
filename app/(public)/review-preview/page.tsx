import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import ReviewsStrip from "@/components/sections/ReviewsStrip";
import { readGeneral, readPage } from "@/lib/cms/public";
import { reviewsDefaults } from "@/lib/cms/pages";
import { readLocalGoogleReviews } from "@/lib/google-reviews-local";

export const metadata: Metadata = {
  title: "Google reviews preview | KrasPro",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function ReviewPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const [preview, general] = await Promise.all([readLocalGoogleReviews(), readGeneral()]);
  const live = preview.state === "live";
  const reviews = live ? preview.reviews : (await readPage("/reviews", reviewsDefaults)).reviews;
  const status = live
    ? "Live Google Business Profile reviews, newest by original publication date."
    : preview.state === "setup"
      ? "Layout preview only. Showing existing site reviews until Google authorization is connected."
      : "Google could not be loaded (" + preview.state + ("httpStatus" in preview ? ", HTTP " + preview.httpStatus : "") + "). Showing existing site reviews, not live results.";
  return <>
    <section className="bg-canvas py-6">
      <Container>
        <h1 className="text-xl font-bold">Local Google reviews preview</h1>
        <p className="mt-2 text-sm text-copy">{status}</p>
      </Container>
    </section>
    <ReviewsStrip reviews={reviews} googleProfileUrl={general.googleProfileUrl}
      googleRating={live ? preview.rating : general.googleRating}
      googleReviewCount={live ? preview.total : undefined} googleOnly />
  </>;
}
