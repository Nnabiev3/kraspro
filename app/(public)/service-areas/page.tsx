import HomeownerReviews from "@/components/sections/HomeownerReviews";
import ServiceAreas from "@/components/sections/ServiceAreas";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Link from "next/link";


import { getActiveLocations, getActiveServiceLocations, serviceLocationPath } from "@/data/service-locations";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import CTABand from "@/components/sections/CTABand";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Hero from "@/components/sections/Hero";
import { generatedHeroPhoto } from "@/data/hero-photos";
import { deckCover } from "@/data/projects";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { isConfirmed, serviceAreaId } from "@/data/site";
import { areasDefaults } from "@/lib/cms/pages";
import { editedMetadata, readPage, readServices, readSite } from "@/lib/cms/public";

export const generateMetadata = () => editedMetadata("/service-areas", areasDefaults);

export default async function ServiceAreasPage() {
  const [content, site, services] = await Promise.all([readPage("/service-areas", areasDefaults), readSite(), readServices()]);
  const license = site.trust.licensed ? ` Licensed in Maryland${isConfirmed(site.licenseNumber) ? ` (MHIC #${site.licenseNumber})` : ""}.` : "";
  const background = generatedHeroPhoto("service-areas");
  const locations = getActiveLocations().filter(location => site.serviceAreas.includes(location.name));
  const entries = getActiveServiceLocations();
  const counties = [...new Set(locations.map(location => location.county))].sort();
  const unlistedAreas = site.serviceAreas.filter(area => !locations.some(location => location.name === area));
  return (
    <>
      <FaqJsonLd faqs={content.faqs} />
      <Hero fullViewport eyebrow={site.location} title={content.title}
        description={content.introduction.replaceAll("{count}", String(site.serviceAreas.length)).replaceAll("{location}", () => site.location)}
        image={background ?? deckCover}
        breadcrumb={<Breadcrumbs current={{ label: "Service Areas", href: "/service-areas" }} inline />}
        workHref="#communities" workLabel="Find Your Community" />
      <ServiceAreas id="communities" heading={content.listTitle} subheading={content.listDescription} />
      <section className="bg-canvas py-10 md:py-16" aria-label="Services by county"><Container>
        {counties.map(county => <div key={county} className="mb-8 last:mb-0">
          <h3 className="mb-5 text-xl font-semibold text-accent">{county}</h3>
          <ul className="grid gap-5 md:grid-cols-3">{locations.filter(location => location.county === county).sort((first, second) => first.name.localeCompare(second.name)).map(location => <li id={location.slug} key={location.slug} className="scroll-mt-24 rounded-2xl border border-line bg-panel p-6">
            <h4 className="text-xl font-semibold text-ink">{location.name}</h4>
            <p className="mb-5 mt-2 text-sm text-copy">Home remodeling in {location.name}, MD</p>
            <ul className="space-y-3 border-t border-line pt-5">{entries.filter(entry => entry.locationSlug === location.slug).map(entry => <li key={entry.serviceSlug}><Link href={serviceLocationPath(entry)} className="font-semibold text-accent underline underline-offset-4">{services.find(service => service.slug === entry.serviceSlug)?.navLabel ?? entry.service.navLabel}</Link></li>)}</ul>
          </li>)}</ul>
        </div>)}
        <p className="mt-6 text-copy">{content.coverageNote}</p>
      </Container></section>
      {unlistedAreas.length > 0 && <section className="bg-canvas py-10 md:py-16">
        <Container>
          <SectionHeading title={content.communitiesTitle} />
          <ul aria-label="Maryland communities" className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {unlistedAreas.map(area => {
              const localServices = entries.filter(entry => entry.location.name === area);
              return (
                <li key={area} id={serviceAreaId(area)} className="scroll-mt-24 rounded-xl border border-line bg-panel px-4 py-3 font-semibold text-ink target:border-accent target:bg-action target:text-white">
                  {area}
                  {localServices.map(entry => (
                    <Link key={entry.serviceSlug} href={serviceLocationPath(entry)} className="mt-1 block text-sm underline underline-offset-4">
                      {services.find(service => service.slug === entry.serviceSlug)!.navLabel}
                      <span className="sr-only"> in {area}</span>
                    </Link>
                  ))}
                </li>
              );
            })}
          </ul>
        </Container>
      </section>}
      <section className="bg-canvas py-10 md:py-16">
        <Container>
          <SectionHeading title={content.limitsTitle} />
          <p className="max-w-3xl text-lg text-copy">
            {content.limits}{license}
          </p>
        </Container>
      </section>
      <HomeownerReviews />
      <FAQAccordion title={content.faqTitle} faqs={content.faqs} />
      <CTABand {...content.cta} />
    </>
  );
}
