import HomeownerReviews from "@/components/sections/HomeownerReviews";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ServiceGrid from "@/components/sections/ServiceGrid";
import CTABand from "@/components/sections/CTABand";
import Hero from "@/components/sections/Hero";
import { generatedHeroPhoto } from "@/data/hero-photos";
import { deckCover } from "@/data/projects";
import { servicesDefaults } from "@/lib/cms/pages";
import { editedMetadata, readPage, readServices } from "@/lib/cms/public";

export const generateMetadata = () => editedMetadata("/services", servicesDefaults);

export default async function ServicesPage() {
  const [content, services] = await Promise.all([readPage("/services", servicesDefaults), readServices()]);
  const background = generatedHeroPhoto("services");
  return <>
    <Hero fullViewport eyebrow="KrasPro LLC · Maryland" title={content.title} description={content.introduction}
      image={background ?? deckCover}
      breadcrumb={<Breadcrumbs current={{ label: "Services", href: "/services" }} inline />}
      workHref="#services" workLabel="Explore Services" />
    <ServiceGrid services={services} title={content.listTitle} />
    <HomeownerReviews />
    <CTABand {...content.cta} />
  </>;
}
