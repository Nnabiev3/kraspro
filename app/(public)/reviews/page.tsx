import HomeownerReviews from "@/components/sections/HomeownerReviews";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Container from "@/components/ui/Container";
import Hero from "@/components/sections/Hero";
import { generatedHeroPhoto } from "@/data/hero-photos";
import { deckCover } from "@/data/projects";
import ReviewsList from "@/components/sections/ReviewsList";
import { reviewsDefaults } from "@/lib/cms/pages";
import { editedMetadata, readGeneral, readReviews, readServices } from "@/lib/cms/public";

export const generateMetadata = () => editedMetadata("/reviews", reviewsDefaults);

export default async function ReviewsPage() {
  const [content, general, services] = await Promise.all([readReviews(), readGeneral(), readServices()]);
  const background = generatedHeroPhoto("reviews");
  return <>
    <Hero eyebrow="KrasPro LLC · Maryland" title={content.title} description={content.metaDescription}
      image={background ?? deckCover}
      breadcrumb={<Breadcrumbs current={{ label: "Reviews", href: "/reviews" }} inline />}
      workHref="#all-homeowner-reviews" workLabel="Read the Reviews" />
    <HomeownerReviews />
    <section id="all-homeowner-reviews" className="scroll-mt-24 bg-canvas py-10 md:py-16">
      <Container>
        <ReviewsList reviews={content.reviews} emptyText={content.emptyText} reviewUrl={general.reviewUrl} services={services.map(({ slug, navLabel }) => ({ slug, navLabel }))} />
      </Container>
    </section>
  </>;
}
