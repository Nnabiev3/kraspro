import HomeownerReviews from "@/components/sections/HomeownerReviews";
import { formatPhoneDisplay, phoneHref } from "@/lib/phone";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import FAQAccordion from "@/components/sections/FAQAccordion";
import Hero from "@/components/sections/Hero";
import JsonLd from "@/components/seo/JsonLd";
import QuoteForm from "@/components/forms/QuoteForm";
import Container from "@/components/ui/Container";
import { isConfirmed } from "@/data/site";
import { generatedHeroPhoto } from "@/data/hero-photos";
import { deckCover } from "@/data/projects";
import { absoluteUrl } from "@/lib/seo";
import { contactDefaults } from "@/lib/cms/pages";
import { editedMetadata, readPage, readSite } from "@/lib/cms/public";

export const generateMetadata = () => editedMetadata("/contact", contactDefaults);

export default async function ContactPage() {
  const [content, site] = await Promise.all([readPage("/contact", contactDefaults), readSite()]);
  const background = generatedHeroPhoto("contact");
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", name: content.metaTitle, url: absoluteUrl("/contact") }} />
    <FaqJsonLd faqs={content.faqs} />
    <Hero eyebrow={site.location} title={content.title} description={content.introduction}
      image={background ?? deckCover}
      breadcrumb={<Breadcrumbs current={{ label: "Contact", href: "/contact" }} inline />}
      quoteHref="#request-visit" />
    <section id="request-visit" className="scroll-mt-24 bg-tint py-10 md:py-16">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <QuoteForm sourcePage="/contact" />
          <div>
            <h2 className="font-heading text-2xl font-semibold text-ink">{content.contactsTitle}</h2>
            <address className="mt-4 space-y-2 not-italic">
              {isConfirmed(site.phone) && <p><a className="underline" href={phoneHref(site.phone)}>{formatPhoneDisplay(site.phone)}</a></p>}
              {isConfirmed(site.email) && <p><a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>}
              <p>{isConfirmed(site.streetAddress) ? site.streetAddress : site.location}</p>
              {isConfirmed(site.hours) && <p>{site.hours}</p>}
            </address>
            <h2 className="mt-8 font-heading text-2xl font-semibold text-ink">{content.nextTitle}</h2>
            <p className="mt-4">{content.nextDescription}{isConfirmed(site.responseTime) && ` Our expected response time is ${site.responseTime}.`}</p>
            <h2 className="mt-8 font-heading text-2xl font-semibold text-ink">{content.preparationTitle}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">{content.preparation.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="mt-5"><Link href={content.coverageLink.href} className="font-semibold text-accent underline underline-offset-4">{content.coverageLink.label}</Link></p>
          </div>
        </div>
      </Container>
    </section>
    <HomeownerReviews />
    <FAQAccordion title={content.faqTitle} faqs={content.faqs} />
  </>;
}
