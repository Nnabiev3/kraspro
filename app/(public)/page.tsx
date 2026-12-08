import FaqJsonLd from "@/components/seo/FaqJsonLd";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FeaturedServices from "@/components/sections/FeaturedServices";
import FinancingBand from "@/components/sections/FinancingBand";
import Hero from "@/components/sections/Hero";
import HomeContact from "@/components/sections/HomeContact";
import HomeCredentials, { HomeBadges } from "@/components/sections/HomeCredentials";
import HomeInfoSection from "@/components/sections/HomeInfoSection";
import HomeQuoteSection from "@/components/sections/HomeQuoteSection";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ProjectGallery from "@/components/sections/ProjectGallery";
import ReviewsStrip from "@/components/sections/ReviewsStrip";
import ServiceAreas from "@/components/sections/ServiceAreas";
import { contactDefaults, homeDefaults, reviewsDefaults } from "@/lib/cms/pages";
import { editedMetadata, preservePhotoDetails, readGeneral, readHome, readPage, readServices } from "@/lib/cms/public";

export const generateMetadata = () => editedMetadata("/", homeDefaults);

export default async function HomePage() {
  const [content, reviews, catalog, general, contact] = await Promise.all([
    readHome(), readPage("/reviews", reviewsDefaults), readServices(), readGeneral(), readPage("/contact", contactDefaults),
  ]);
  const featured = content.featured.flatMap(item => {
    const service = catalog.find(entry => entry.slug === item.slug);
    if (!service) return [];
    return [{
      slug: service.slug,
      navLabel: service.navLabel,
      description: item.description,
      image: service.slug === "window-door-renewal" ? content.windowCardImage : service.heroImage,
    }];
  });
  return <>
    <FaqJsonLd faqs={content.faqs} />
    <Hero {...content.hero} home quoteHref="#quote" workHref={content.gallery.length ? "#project-photos" : undefined} />
    <HomeQuoteSection id="quote" title={contact.title} nextTitle={contact.nextTitle} />
    <HomeCredentials {...content.homeCredentials} licenseNumber={general.licenseNumber} insuranceAmountConfirmed={general.insuranceAmountConfirmed} />
    <HomeBadges title={content.badgesTitle} badges={content.homeBadges} />
    <HomeInfoSection {...content.homeStandard} variant="standard" />
    <HomeInfoSection {...content.homeConcerns} variant="concerns" />
    <FeaturedServices services={featured} />
    <FinancingBand {...content.homeFinancing} />
    <ProjectGallery id="project-photos" title={content.galleryTitle} photos={preservePhotoDetails(content.gallery)} home />
    <ProcessSteps title={content.processTitle} steps={content.process} home />
    <ReviewsStrip reviews={reviews.reviews} googleProfileUrl={general.googleProfileUrl} />
    <ServiceAreas {...content.homeAreas} location={general.location} />
    <HomeInfoSection title={content.homeWeather.title} cards={content.homeWeather.weatherCards} variant="weather" />
    <HomeContact {...content.homeContact} phone={general.phone} email={general.email} />
    <FAQAccordion title={content.faqTitle} faqs={content.faqs} home />
    <HomeQuoteSection id="quote-bottom" {...content.cta} nextTitle={contact.nextTitle} />
  </>;
}
