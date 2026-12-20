import CompanyCredentials from "@/components/sections/CompanyCredentials";
import HomeownerReviews from "@/components/sections/HomeownerReviews";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import CTABand from "@/components/sections/CTABand";
import Hero from "@/components/sections/Hero";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { aboutDefaults } from "@/lib/cms/pages";
import { editedMetadata, readPage, readSite } from "@/lib/cms/public";
import { isConfirmed } from "@/data/site";
import { generatedHeroPhoto } from "@/data/hero-photos";
import { absoluteUrl } from "@/lib/seo";
export const generateMetadata = () => editedMetadata("/about", aboutDefaults);

export default async function AboutPage() {
  const [content, site] = await Promise.all([readPage("/about", aboutDefaults), readSite()]);
  const background = generatedHeroPhoto("about");

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: content.metaTitle, url: absoluteUrl("/about") }} />
      <FaqJsonLd faqs={content.faqs} />
      <Hero eyebrow={site.location} title={content.title}
        description={content.introduction.replaceAll("{location}", () => site.location)}
        image={background ?? content.image}
        breadcrumb={<Breadcrumbs current={{ label: "About", href: "/about" }} inline />}
        workHref="/services" workLabel="Explore Services" />
      <section className="bg-canvas py-10 md:py-16">
        <Container className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink">How we approach your home</h2>
            <p className="mt-4 max-w-xl text-lg text-copy">
              {content.approach}
            </p>
            {isConfirmed(content.story) && <p className="mt-3 max-w-xl text-lg text-copy">{content.story}</p>}
            <p className="mt-4 max-w-xl text-copy">For repairs, we discuss what is worth keeping. For a remodel, we start with how you use the space and where the current layout falls short.</p>
            <Link href="/#project-photos" className="mt-5 inline-block font-semibold text-accent underline underline-offset-4">Browse photos of KrasPro projects</Link>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-panel">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm text-copy">{content.caption}</figcaption>
          </figure>
        </Container>
      </section>
      <CompanyCredentials licenseNumber={site.licenseNumber} />
      <section id="our-process" className="scroll-mt-24 contrast-block bg-navy py-10 md:py-16">
        <Container className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink">{content.processTitle}</h2>
            <ol className="mt-3 divide-y divide-line">
              {content.process.map(({ title, description }) => (
                <li key={title} className="py-3">
                  <h3 className="font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-copy">{description}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink">{content.quoteTitle}</h2>
            <p className="mt-3 text-copy">
              {content.quoteDescription}
              {site.trust.itemizedQuotes && " We break the quote into line items so you can see what is included."}
            </p>
            {content.commitments.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-copy">
                {content.commitments.map((description, index) => (
                  <li key={index}>{description}</li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-copy">
              For an example of what goes into the scope, see how we review{" "}
              <Link href="/services/deck-building" className="font-semibold text-accent underline underline-offset-4">deck repair and replacement</Link>.
            </p>
          </div>
        </Container>
      </section>
      <section className="bg-canvas py-10 md:py-16">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink">{content.areasTitle}</h2>
            <p className="mt-2 max-w-xl text-copy">
              {content.areasDescription.replaceAll("{company}", () => site.name)}
            </p>
          </div>
          <Button href="/service-areas" variant="secondary">See Service Areas</Button>
        </Container>
      </section>
      <HomeownerReviews />
      <FAQAccordion title={content.faqTitle} faqs={content.faqs} />
      <CTABand {...content.cta} />
    </>
  );
}
