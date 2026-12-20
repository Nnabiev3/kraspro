import ServicePageFrame from "./ServicePageFrame";
import ServiceRelatedGrid from "./ServiceRelatedGrid";
import Link from "next/link";
import { Check } from "lucide-react";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import QuoteForm from "@/components/forms/QuoteForm";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceAreas from "@/components/sections/ServiceAreas";
import { serviceAreasCopy } from "@/data/site";
import { getServiceAreaHrefFor } from "@/data/service-area-links";
import { projectGuides } from "@/data/geo-guide-defaults";
import LocationProjectGuide from "@/components/service/LocationProjectGuide";
import { isEditorialHeroIllustration, pageHeroPhoto } from "@/data/hero-photos";
import { locationPath } from "@/data/locations";
import { getActiveServiceLocations, serviceLocationPath, type ServiceLocation, type ServiceLocationArea } from "@/data/service-locations";
import type { Service } from "@/data/services";
import { geoServiceDefaults } from "@/lib/cms/pages";
import { preservePhotoDetails, readServices } from "@/lib/cms/public";
import { isSharedServicePortfolio, servicePhotos } from "@/data/projects";
import { absoluteUrl } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { geoProjectAnswers } from "@/data/geo-project-answers";

const previousRemodelingCovers: Partial<Record<string, string>> = {
  "basement-remodeling": "/images/services/basement-remodeling.jpg",
  "bathroom-remodeling": "/images/projects/kraspro/shower-tiling.jpg",
  "kitchen-remodeling": "/images/services/kitchen-remodeling.jpg",
};

export default async function LocationServicePageLayout({ entry, location, service, content }: { entry: ServiceLocation; location: ServiceLocationArea; service: Service; content: ReturnType<typeof geoServiceDefaults> }) {
  const services = await readServices();
  const path = serviceLocationPath(entry);
  const local = entry.localGuide;
  const sharedPhotos = isSharedServicePortfolio(content.gallery, service.slug, location.name);
  const photos = sharedPhotos ? [] : preservePhotoDetails(content.gallery, servicePhotos[service.slug]);
  const related = getActiveServiceLocations().filter(item => item.locationSlug === location.slug && item.serviceSlug !== service.slug
    && (!local || local.relatedServices.includes(item.serviceSlug)));
  const hub = location.hub;
  const cityPath = locationPath(location);
  const isBathroom = service.slug === "bathroom-remodeling";
  const isChristmasLighting = service.slug === "christmas-light-installation";
  const projectGuide = projectGuides[service.slug];
  const localAnswer = geoProjectAnswers[path];
  const areaServed = { "@type": "City", name: `${location.name}, Maryland` };
  // Older CMS documents can still carry the previous shared cover.
  const originalImage = local?.image && content.heroImage.src === previousRemodelingCovers[entry.serviceSlug]
    ? local.image
    : content.heroImage;
  const heroImage = local?.image ? originalImage : pageHeroPhoto(
    originalImage, `${entry.serviceSlug}-${location.slug}`,
    geoServiceDefaults(entry, location, service).heroImage.src, service.slug,
  );
  const guideProps = entry.guide && {
    city: location.name,
    examples: content.examples ?? [],
  };

  return <ServicePageFrame
    breadcrumb={{ parents: [{ label: "Service Areas", href: "/service-areas" }, { label: location.name, href: cityPath }], current: { label: service.navLabel, href: path } }}
    structuredData={<>
      <JsonLd data={{ ...serviceSchema(service), name: content.title, description: content.introduction, url: absoluteUrl(path), areaServed }} />
      <FaqJsonLd faqs={content.faqs} />
    </>}
    hero={{
      eyebrow: `${location.name}, ${hub?.county ?? "Maryland"}`, title: content.title, description: content.introduction,
      image: { ...heroImage, isPlaceholder: heroImage.src === service.heroImage.src && service.heroImage.isPlaceholder },
      imageSize: local?.image?.src === heroImage.src ? local.image : undefined,
      imageNote: isEditorialHeroIllustration(heroImage.src) ? "Illustrative image, not a KrasPro project photograph." : undefined,
      workHref: photos.length ? "#project-photos" : sharedPhotos ? `/services/${service.slug}#project-photos` : undefined, quoteHref: "#request-quote",
    }}
    gallery={{ photos, title: "A closer look at our " + service.navLabel.toLowerCase() + " work" }}
    galleryNote={<Container className="service-gallery-note"><p className="service-prose text-sm text-copy">Examples of KrasPro work. Project towns have not been confirmed for these photographs; they are not presented as completed jobs in {location.name}.</p></Container>}
    intro={<><nav aria-label="Explore this service and area" className="bg-canvas pt-5"><Container className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-accent"><Link href={`/services/${service.slug}`} className="underline underline-offset-4">{service.navLabel} across Maryland</Link><Link href={cityPath} className="underline underline-offset-4">All services in {location.name}</Link><Link href="/service-areas" className="underline underline-offset-4">All service areas</Link></Container></nav>
    <section className="service-section bg-canvas"><Container className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        {(isBathroom || isChristmasLighting) && <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">Why Work With KrasPro</p>}
        <SectionHeading title={content.focusTitle} />
        <div className="service-prose space-y-4 text-copy">{content.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
      <aside className="rounded-xl border border-line bg-panel p-4 sm:p-6">
        <h2 className="text-2xl font-semibold text-ink">What to discuss before the quote</h2>
        <ul className="mt-4 space-y-3">{content.checklist.map(item => <li key={item} className="flex gap-3 text-ink"><Check className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}</ul>
        {localAnswer && <div className="mt-7 border-t border-line pt-5">
          <h3 className="font-semibold text-ink">{localAnswer.question}</h3>
          <p className="mt-2 text-sm leading-relaxed text-copy">{localAnswer.answer}</p>
          <a href={localAnswer.url} className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4">{localAnswer.source}</a>
        </div>}
        {hub && !local && !localAnswer && <><p className="mt-7 border-t border-line pt-5 text-sm leading-relaxed text-copy">In {hub.county}, use your exact property address when checking which local requirements apply. The proposed scope matters as well as the location.</p><a href={hub.source.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4">County community information</a></>}
      </aside>
    </Container></section></>}
    checks={local && <section className="service-section bg-canvas"><Container className="grid gap-10 lg:grid-cols-2">
      <div>
        <SectionHeading title={`Homes and neighborhoods we work with in ${location.name}`} />
        <p className="service-prose text-copy">{content.localHomes}</p>
      </div>
      <div>
        <SectionHeading title="Local things to know" />
        <dl className="space-y-4">{content.localNotes?.map(note => <div key={note.title}>
          <dt className="font-semibold text-ink">{note.title}</dt>
          <dd className="leading-relaxed text-copy">{note.description}{note.sourceUrl && <> <a href={note.sourceUrl} className="font-semibold text-accent underline underline-offset-4">Source<span className="sr-only"> for {note.title}</span></a></>}</dd>
        </div>)}</dl>
      </div>
    </Container></section>}
    process={guideProps && content.processTitle && content.process && <LocationProjectGuide {...guideProps} guide={{
      service: local ? service.navLabel : projectGuide?.service ?? service.navLabel, processTitle: content.processTitle, steps: content.process,
      exampleDisclosure: local ? "Illustrative project scenarios." : projectGuide?.exampleDisclosure ?? "",
    }} />}
    faq={{ title: content.faqTitle, faqs: content.faqs }}
    quote={{ ...content.cta, children: <QuoteForm sourcePage={path} defaultService={service.slug} /> }}
    legacyQuoteAnchor
    related={<ServiceRelatedGrid title={"More for your " + location.name + " home"} items={related.flatMap(item => {
      const match = services.find(value => value.slug === item.serviceSlug);
      return match ? [{ service: match, href: serviceLocationPath(item) }] : [];
    })} />}
    areas={<ServiceAreas currentCity={location.name}
      heading={service.slug === "deck-building" ? serviceAreasCopy.deckBuilding : serviceAreasCopy.nearby}
      subheading={serviceAreasCopy.chooseCommunity} getHref={getServiceAreaHrefFor(service.slug, { currentSlug: location.slug, nearby: local?.nearby ?? entry.guide?.nearby })} />}
  />;
}
