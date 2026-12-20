import HomeownerReviews from "@/components/sections/HomeownerReviews";
import ServiceAreas from "@/components/sections/ServiceAreas";
import { serviceAreasCopy } from "@/data/site";
import { formatPhoneDisplay, phoneHref } from "@/lib/phone";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import QuoteForm from "@/components/forms/QuoteForm";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Hero from "@/components/sections/Hero";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { SourcedText } from "@/data/cities/types";
import { cityHubs } from "@/data/geo";
import { generatedHeroPhoto } from "@/data/hero-photos";
import { deckCover } from "@/data/projects";
import { locationPath } from "@/data/locations";
import { getActiveServiceLocations, serviceLocationPath } from "@/data/service-locations";
import { cityHubDefaults } from "@/lib/cms/pages";
import { readPage, readServices, readGeneral } from "@/lib/cms/public";

function Source({ url, label = "Source" }: { url: string; label?: string }) {
  return <a href={url} className="text-sm font-semibold text-accent underline underline-offset-4">{label}</a>;
}

function LocalNote({ title, note }: { title: string; note: SourcedText | null }) {
  if (!note) return null;
  return <div>
    <h3 className="text-xl font-semibold text-ink">{title}</h3>
    <p className="my-2 leading-relaxed text-copy">{note.text}</p>
    <Source url={note.sourceUrl} />
  </div>;
}

export default async function CityHubLayout({ city }: { city: (typeof cityHubs)[number] }) {
  const path = locationPath(city);
  const localServices = new Map(getActiveServiceLocations()
    .filter(entry => entry.locationSlug === city.slug)
    .map(entry => [entry.serviceSlug, entry]));
  const [services, content, general] = await Promise.all([readServices(), readPage(path, cityHubDefaults(city)), readGeneral()]);
  const { cta } = content;
  const issues = content.hubIssues.filter(({ reviewId }) => reviewId === "" || city.localIssues[Number(reviewId)]?.needsTradeReview === false);
  const faqs = content.hubFaqs.filter(({ reviewId }) => reviewId === "" || city.faq[Number(reviewId)]?.needsTradeReview === false);
  const background = generatedHeroPhoto(`city-${city.slug}`);


  return <>
    <Hero fullViewport eyebrow={`${city.county.text}, Maryland`} title={content.title} description={content.introduction}
      image={background ?? deckCover}
      breadcrumb={<Breadcrumbs parents={[{ label: "Service Areas", href: "/service-areas" }]} current={{ label: city.name, href: path }} inline />}
      workHref="#local-services" workLabel="Explore Local Services" quoteHref="#request-quote" />

    <section className=" py-10 md:py-16">
      <Container>
        <SectionHeading title={`Why local matters in ${city.name}`} />
        <p className="mb-6"><Source url={city.lead.sourceUrl} label={`Local background for ${city.name}`} /></p>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-ink">Housing profile</h3>
            <p className="my-2 leading-relaxed text-copy">{content.housingText}</p>
            <div className="flex flex-wrap gap-3">{city.housingProfile.sourceUrls.map((url, index) => (
              <Source key={url} url={url} label={city.housingProfile.sourceUrls.length === 1 ? "Housing data source" : `Housing data source ${index + 1}`} />
            ))}</div>
          </div>
          <LocalNote title="Building permit authority" note={{ ...city.countyPermitAuthority, text: content.permitText }} />
          <LocalNote title="Historic districts" note={city.historicNote && content.historicText ? { ...city.historicNote, text: content.historicText } : null} />
          <LocalNote title="Confirm your project address" note={city.addressAmbiguityNote && content.addressText ? { ...city.addressAmbiguityNote, text: content.addressText } : null} />
        </div>
      </Container>
    </section>

    <section className="bg-canvas py-10 md:py-16">
      <Container>
        <SectionHeading title={`Where we work in ${city.name}`} />
        <ul className="grid gap-4 md:grid-cols-3">
          {content.neighborhoods.map(({ name, oneLineNote, sourceUrl }) => <li key={name} className="rounded-2xl border border-line bg-panel p-6">
            <h3 className="text-xl font-semibold text-ink">{name}</h3>
            <p className="my-2 leading-relaxed text-copy">{oneLineNote}</p>
            <Source url={sourceUrl} />
          </li>)}
        </ul>
        <dl className="mt-6 space-y-3">
          {([["Verified mailing ZIP codes", city.zips], ["Local roads", city.roads]] as const).filter(([, items]) => items.length).map(([label, items]) => (
            <div key={label} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <dt className="font-semibold text-ink">{label}</dt>
              {items.map(({ text, sourceUrl }) => <dd key={text}><Source url={sourceUrl} label={text} /></dd>)}
            </div>
          ))}
        </dl>
      </Container>
    </section>

    {!!issues.length && <section className=" py-10 md:py-16">
      <Container>
        <SectionHeading title={`What to check on ${city.name} homes`} />
        <ul className="grid gap-6 md:grid-cols-3">
          {issues.map(issue => <li key={issue.title} className="border-t-2 border-accent pt-4">
            <h3 className="text-xl font-semibold text-ink">{issue.title}</h3>
            <p className="mt-2 leading-relaxed text-copy">{issue.text}</p>
          </li>)}
        </ul>
      </Container>
    </section>}

    <section id="local-services" className="scroll-mt-24 bg-canvas py-10 md:py-16">
      <Container>
        <SectionHeading title={`Services in ${city.name}`} />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(service => {
            const entry = localServices.get(service.slug);
            return <li key={service.slug} className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="text-xl font-semibold text-ink">
                <Link href={entry ? serviceLocationPath(entry) : `/services/${service.slug}`} className="underline-offset-4 hover:text-accent hover:underline">{service.navLabel}</Link>
              </h3>
              <p className="mt-2 leading-relaxed text-copy">{entry?.introduction ?? service.heroSubhead}</p>
            </li>;
          })}
        </ul>
      </Container>
    </section>

    <HomeownerReviews />
    {!!faqs.length && <>
      <FaqJsonLd faqs={faqs} />
      <FAQAccordion title={content.faqTitle} faqs={faqs} />
    </>}
    <ServiceAreas currentCity={city.name} heading={serviceAreasCopy.nearbyTowns} subheading={serviceAreasCopy.chooseCommunity} />
    <Container className="pb-10 md:pb-16">
      <section id="request-quote" className="contrast-block grid scroll-mt-24 items-start gap-8 rounded-3xl bg-navy px-6 py-10 md:grid-cols-2 md:px-12 md:py-16">
        <div>
          <h2 className="font-heading text-3xl font-semibold">{cta.title}</h2>
          <p className="mt-4 max-w-md text-lg">{cta.description}</p>
          {general.phone && <a className="mt-4 inline-block underline underline-offset-4" href={phoneHref(general.phone)}>{formatPhoneDisplay(general.phone)}</a>}
        </div>
        <QuoteForm sourcePage={path} />
      </section>
    </Container>
  </>;
}
