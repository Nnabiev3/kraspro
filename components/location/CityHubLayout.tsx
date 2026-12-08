import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import QuoteForm from "@/components/forms/QuoteForm";
import FAQAccordion from "@/components/sections/FAQAccordion";
import BusinessCredentials from "@/components/sections/BusinessCredentials";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import { hubBusiness } from "@/data/business";
import type { SourcedText } from "@/data/cities/types";
import { cityHubs, hubDraftReasons, isHubIndexable } from "@/data/geo";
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
    .filter(entry => entry.locationSlug === city.slug && entry.localGuide)
    .map(entry => [entry.serviceSlug, serviceLocationPath(entry)]));
  const [services, content, general] = await Promise.all([readServices(), readPage(path, cityHubDefaults(city)), readGeneral()]);
  const { cta } = content;
  const missing = hubDraftReasons(city);
  const draft = missing.length > 0;
  const issues = content.hubIssues.filter(({ reviewId }) => draft || reviewId === "" || city.localIssues[Number(reviewId)]?.needsTradeReview === false);
  const faqs = content.hubFaqs.filter(({ reviewId }) => draft || reviewId === "" || city.faq[Number(reviewId)]?.needsTradeReview === false);
  const nearby = city.nearbyCities.flatMap(slug => {
    const match = cityHubs.find(candidate => candidate.slug === slug);
    return match && isHubIndexable(match) ? [match] : [];
  });

  return <>
    <Breadcrumbs parents={[{ label: "Service Areas", href: "/service-areas" }]} current={{ label: city.name, href: path }} />
    {draft && <aside className="border-b border-amber-300 bg-amber-50 py-3 text-amber-950">
      <Container><strong>DRAFT - missing:</strong> {missing.join(", ")}.</Container>
    </aside>}
    <section className="bg-canvas py-10 md:py-16">
      <Container className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="font-heading text-4xl font-semibold leading-tight text-ink md:text-5xl">
            {content.title}
          </h1>
          <p className="mb-2 mt-5 max-w-xl text-lg leading-relaxed text-copy">{content.introduction}</p>
          <Source url={city.lead.sourceUrl} />
          <div className="mt-6 flex flex-wrap items-center gap-2" aria-label="Service area and credentials">
            <Badge>{city.county.text}</Badge>
            <Source url={city.county.sourceUrl} label="County source" />
            {hubBusiness.insured && <Badge>Insured</Badge>}
          </div>
          <BusinessCredentials {...general} className="mt-4 text-copy" />
        </div>
        <div className="rounded-2xl border border-line bg-panel p-6 shadow-sm md:p-8">
          <h2 className="mb-5 font-heading text-2xl font-semibold text-ink">Request a quote</h2>
          <QuoteForm sourcePage={path} />
        </div>
      </Container>
    </section>

    <section className=" py-10 md:py-16">
      <Container>
        <SectionHeading title={`Why local matters in ${city.name}`} />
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

    <section className="bg-canvas py-10 md:py-16">
      <Container>
        <SectionHeading title={`Services in ${city.name}`} />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(service => <li key={service.slug} className="rounded-2xl border border-line bg-panel p-6">
            <h3 className="text-xl font-semibold text-ink">
              <Link href={localServices.get(service.slug) ?? `/services/${service.slug}`} className="underline-offset-4 hover:text-accent hover:underline">{service.navLabel}</Link>
            </h3>
            <p className="mt-2 leading-relaxed text-copy">{service.heroSubhead}</p>
          </li>)}
        </ul>
      </Container>
    </section>

    {!!faqs.length && <>
      {!draft && <FaqJsonLd faqs={faqs} />}
      <FAQAccordion title={content.faqTitle} faqs={faqs} />
    </>}
    {nearby.length >= 3 && <section className="bg-canvas py-10 md:py-16">
      <Container>
        <SectionHeading title="Nearby towns" />
        <ul className="flex flex-wrap gap-x-6 gap-y-3">{nearby.slice(0, 6).map(candidate => (
          <li key={candidate.slug}><Link className="font-semibold text-accent underline underline-offset-4" href={locationPath(candidate)}>{candidate.name}</Link></li>
        ))}</ul>
      </Container>
    </section>}
    <Container className="pb-10 md:pb-16">
      <section className="contrast-block grid items-start gap-8 rounded-3xl bg-navy px-6 py-10 md:grid-cols-2 md:px-12 md:py-16">
        <div>
          <h2 className="font-heading text-3xl font-semibold">{cta.title}</h2>
          <p className="mt-4 max-w-md text-lg">{cta.description}</p>
          {general.phone && <a className="mt-4 inline-block underline underline-offset-4" href={`tel:${general.phone}`}>{general.phone}</a>}
        </div>
        <div className="light-surface rounded-2xl border border-line bg-panel p-6 text-copy"><QuoteForm sourcePage={path} /></div>
      </section>
    </Container>
  </>;
}
