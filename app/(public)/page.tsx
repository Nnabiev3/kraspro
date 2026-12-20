import FaqJsonLd from "@/components/seo/FaqJsonLd";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FeaturedServices from "@/components/sections/FeaturedServices";
import FinancingBand from "@/components/sections/FinancingBand";
import Hero from "@/components/sections/Hero";
import HomeContact from "@/components/sections/HomeContact";
import HomeCredentials, { MobileHomeCredentials } from "@/components/sections/HomeCredentials";
import HomeInfoSection from "@/components/sections/HomeInfoSection";
import HomeQuoteSection from "@/components/sections/HomeQuoteSection";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ProjectGallery from "@/components/sections/ProjectGallery";
import HomeownerReviews from "@/components/sections/HomeownerReviews";
import ServiceAreas from "@/components/sections/ServiceAreas";
import { contactDefaults, homeDefaults } from "@/lib/cms/pages";
import { editedMetadata, preservePhotoDetails, readGeneral, readHeader, readHome, readPage, readReviews, readServices } from "@/lib/cms/public";
import { headerDefaults } from "@/lib/cms/settings";

export const generateMetadata = () => editedMetadata("/", homeDefaults);

export default async function HomePage() {
  const [content, reviews, catalog, general, contact, header] = await Promise.all([
    readHome(), readReviews(), readServices(), readGeneral(), readPage("/contact", contactDefaults), readHeader(),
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
  const mobileQuoteLabel = header.mobileQuote || header.quote.label || headerDefaults.quote.label;
  return <>
    <FaqJsonLd faqs={content.faqs} />
    <Hero
      {...content.hero}
      home
      quoteHref="#quote"
      workHref={content.gallery.length ? "#project-photos" : undefined}
      mobileImage={content.homeHeroMobileImage}
      mobileDescription={content.homeHeroMobile.mobileDescription}
      mobileQuoteLabel={mobileQuoteLabel}
      mobileWorkLabel={content.gallery.length ? content.homeHeroMobile.mobileWorkLabel : content.homeHeroMobile.mobileServicesLabel}
      reviewsHref={reviews.reviewBlockEnabled && reviews.reviews.length ? "#homeowner-reviews" : "/reviews"}
    />
    <HomeQuoteSection id="quote" title={contact.title} mobileTitle={mobileQuoteLabel} nextTitle={contact.nextTitle}
      mobileCredentials={<MobileHomeCredentials {...content.homeCredentials} badgesTitle={content.badgesTitle} badges={content.homeBadges} />} />
    <HomeCredentials {...content.homeCredentials} licenseNumber={general.licenseNumber} insuranceAmountConfirmed={general.insuranceAmountConfirmed}
      badgesTitle={content.badgesTitle} badges={content.homeBadges} />
    <HomeInfoSection {...content.homeStandard} variant="standard" />
    <HomeInfoSection {...content.homeConcerns} variant="concerns" />
    <FeaturedServices services={featured} />
    <FinancingBand {...content.homeFinancing} />
    <ProjectGallery id="project-photos" title={content.galleryTitle} photos={preservePhotoDetails(content.gallery)} home />
    <ProcessSteps title={content.processTitle} steps={content.process} home />
    <HomeownerReviews />
    <ServiceAreas heading={content.homeAreas.title}
      subheading={content.homeAreas.description.replaceAll("{location}", () => general.location)}
      mapTitle={content.homeAreas.mapTitle === "Map of Reisterstown, Maryland" ? undefined : content.homeAreas.mapTitle} />
    <HomeInfoSection title={content.homeWeather.title} cards={content.homeWeather.weatherCards} variant="weather" />
    <HomeContact {...content.homeContact} phone={general.phone} email={general.email} />
    <FAQAccordion title={content.faqTitle} faqs={content.faqs} home />
    <HomeQuoteSection id="quote-bottom" {...content.cta} nextTitle={contact.nextTitle} />
  </>;
}
