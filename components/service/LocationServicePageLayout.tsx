import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Hero from "@/components/sections/Hero";
import ProjectGallery from "@/components/sections/ProjectGallery";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABand from "@/components/sections/CTABand";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import QuoteForm from "@/components/forms/QuoteForm";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import LocationLinks from "@/components/location/LocationLinks";
import { projectGuides } from "@/data/geo-guide-defaults";
import LocationProjectGuide from "@/components/service/LocationProjectGuide";
import { findCityHub, publicCityHubHref } from "@/data/geo";
import { locationPath } from "@/data/locations";
import { getActiveServiceLocations, serviceLocationPath, type ServiceLocation, type ServiceLocationArea } from "@/data/service-locations";
import type { Service } from "@/data/services";
import type { geoServiceDefaults } from "@/lib/cms/pages";
import { preservePhotoDetails, readServices, readSite } from "@/lib/cms/public";
import { servicePhotos } from "@/data/projects";
import { absoluteUrl } from "@/lib/seo";
import { localBusinessSchema, serviceSchema } from "@/lib/schema";

const previousRemodelingCovers: Partial<Record<string, string>> = {
  "basement-remodeling": "/images/services/basement-remodeling.jpg",
  "bathroom-remodeling": "/images/projects/kraspro/shower-tiling.jpg",
  "kitchen-remodeling": "/images/services/kitchen-remodeling.jpg",
};

export default async function LocationServicePageLayout({ entry, location, service, content }: { entry: ServiceLocation; location: ServiceLocationArea; service: Service; content: ReturnType<typeof geoServiceDefaults> }) {
  const services = await readServices();
  const path = serviceLocationPath(entry);
  const local = entry.localGuide;
  const photos = preservePhotoDetails(content.gallery, servicePhotos[service.slug]);
  const related = getActiveServiceLocations().filter(item => item.locationSlug === location.slug && item.serviceSlug !== service.slug
    && (!local || local.relatedServices.includes(item.serviceSlug)));
  const hub = location.hub;
  const cityPath = locationPath(location);
  const cityHref = hub || findCityHub(cityPath) ? publicCityHubHref(cityPath) : local ? `/service-areas#${location.slug}` : undefined;
  const isBathroom = service.slug === "bathroom-remodeling";
  const isChristmasLighting = service.slug === "christmas-light-installation";
  const projectGuide = projectGuides[service.slug];
  const areaServed = { "@type": "City", name: `${location.name}, Maryland` };
  const site = local ? await readSite() : undefined;
  // Older CMS documents can still carry the previous shared cover.
  const heroImage = local?.image && content.heroImage.src === previousRemodelingCovers[entry.serviceSlug]
    ? local.image
    : content.heroImage;
  const ownImage = local?.image?.src === heroImage.src ? local.image : undefined;
  const imageCaption = isChristmasLighting && heroImage.src === "/images/services/christmas-light-installation.jpg"
    ? "Illustrative seasonal lighting design"
    : undefined;
  const guideProps = entry.guide && {
    city: location.name,
    examples: content.examples ?? [],
  };
  return <>
    <Breadcrumbs parents={[{ label: service.navLabel, href: `/services/${service.slug}` }]} current={{ label: location.name, href: path }} />
    {site && <JsonLd data={{ ...localBusinessSchema(site, site.logo), areaServed }} />}
    <JsonLd data={{ ...serviceSchema(service), name: content.title, description: content.introduction, url: absoluteUrl(path), areaServed }} />
    <FaqJsonLd faqs={content.faqs} />
    <Hero eyebrow={`${location.name}, ${hub?.county ?? "Maryland"}`} title={content.title} description={content.introduction} image={{ ...heroImage, isPlaceholder: heroImage.src === service.heroImage.src && service.heroImage.isPlaceholder }} imageSize={ownImage} imageCaption={imageCaption} workHref={photos.length ? "#project-photos" : undefined} quoteHref="#request-quote" />
    <nav aria-label="Explore this service and area" className="border-b border-gray-200 bg-white py-5"><Container className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-teal"><Link href={`/services/${service.slug}`} className="underline underline-offset-4">{service.navLabel} across Maryland</Link>{cityHref && <Link href={cityHref} className="underline underline-offset-4">All services in {location.name}</Link>}<Link href="/service-areas" className="underline underline-offset-4">All service areas</Link></Container></nav>
    <section className="bg-white py-14 md:py-24"><Container className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        {(isBathroom || isChristmasLighting) && <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-teal">Why Work With KrasPro</p>}
        <SectionHeading title={content.focusTitle} />
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-gray-600">{content.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
      <aside className="rounded-2xl border border-gray-200 bg-surface p-6 sm:p-8">
        <h2 className="text-2xl font-semibold text-navy">What to discuss before the quote</h2>
        <ul className="mt-6 space-y-5">{content.checklist.map(item => <li key={item} className="flex gap-3 text-navy"><Check className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />{item}</li>)}</ul>
        {hub && !local && <><p className="mt-7 border-t border-gray-200 pt-5 text-sm leading-relaxed text-gray-600">In {hub.county}, use your exact property address when checking which local requirements apply. The proposed scope matters as well as the location.</p><a href={hub.source.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-teal underline underline-offset-4">County community information</a></>}
      </aside>
    </Container></section>
    {photos.length > 0 && <><ProjectGallery id="project-photos" photos={photos} title={`A closer look at our ${service.navLabel.toLowerCase()} work`} /><Container className="pb-10"><p className="max-w-3xl text-sm leading-relaxed text-gray-600">Examples of KrasPro work. Project towns have not been confirmed for these photographs; they are not presented as completed jobs in {location.name}.</p></Container></>}
    {local && <section className="bg-surface py-14 md:py-20"><Container className="grid gap-10 lg:grid-cols-2">
      <div>
        <SectionHeading title={`Homes and neighborhoods we work with in ${location.name}`} />
        <p className="max-w-2xl text-lg leading-relaxed text-gray-600">{content.localHomes}</p>
      </div>
      <div>
        <SectionHeading title="Local things to know" />
        <dl className="space-y-4">{content.localNotes?.map(note => <div key={note.title}>
          <dt className="font-semibold text-navy">{note.title}</dt>
          <dd className="leading-relaxed text-gray-600">{note.description}{note.sourceUrl && <> <a href={note.sourceUrl} className="font-semibold text-teal underline underline-offset-4">Source<span className="sr-only"> for {note.title}</span></a></>}</dd>
        </div>)}</dl>
      </div>
    </Container></section>}
    {guideProps && content.processTitle && content.process && <LocationProjectGuide {...guideProps} guide={{
      service: local ? service.navLabel : projectGuide?.service ?? service.navLabel, processTitle: content.processTitle, steps: content.process,
      exampleDisclosure: local ? "Illustrative project scenarios." : projectGuide?.exampleDisclosure ?? "",
    }} />}
    <FAQAccordion title={content.faqTitle} faqs={content.faqs} />
    {related.length > 0 && <section className="bg-white py-14 md:py-20"><Container><SectionHeading title={`More for your ${location.name} home`} /><ul className="grid gap-4 sm:grid-cols-2">{related.map(item => <li key={item.serviceSlug}><Link href={serviceLocationPath(item)} className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 p-6 text-xl font-semibold text-navy hover:border-teal">{services.find(value => value.slug === item.serviceSlug)!.navLabel}<ArrowUpRight className="size-5 shrink-0 text-teal" aria-hidden="true" /></Link></li>)}</ul></Container></section>}
    <LocationLinks serviceSlug={service.slug} excludeLocation={location.slug} nearby={local?.nearby ?? entry.guide?.nearby} />
    <div id="request-quote" className="scroll-mt-24"><CTABand {...content.cta}><QuoteForm defaultService={service.slug} defaultCity={location.name} sourcePage={path} /></CTABand></div>
  </>;
}
