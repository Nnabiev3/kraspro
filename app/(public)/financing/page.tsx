import HomeownerReviews from "@/components/sections/HomeownerReviews";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import FAQAccordion from "@/components/sections/FAQAccordion";
import ProcessSteps from "@/components/sections/ProcessSteps";
import CTABand from "@/components/sections/CTABand";
import Hero from "@/components/sections/Hero";
import Container from "@/components/ui/Container";
import Link from "next/link";
import { generatedHeroPhoto } from "@/data/hero-photos";
import { deckCover } from "@/data/projects";
import { financingDefaults } from "@/lib/cms/pages";
import { editedMetadata, readPage } from "@/lib/cms/public";

export const generateMetadata = () => editedMetadata("/financing", financingDefaults);

export default async function FinancingPage() {
  const content = await readPage("/financing", financingDefaults);
  const background = generatedHeroPhoto("financing");
  return <>
    <FaqJsonLd faqs={content.faqs} />
    <Hero eyebrow="Maryland home improvement" title={content.title} description={content.introduction}
      image={background ?? deckCover}
      breadcrumb={<Breadcrumbs current={{ label: "Financing", href: "/financing" }} inline />}
      workHref="#compare-financing" workLabel="What to Compare" />
    <section id="compare-financing" className="scroll-mt-24 bg-canvas py-10 md:py-16">
      <Container className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-heading text-3xl font-semibold text-ink">{content.comparisonTitle}</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5">{content.comparison.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <aside className="self-start rounded-2xl border border-line bg-tint p-6">
          <p className="leading-relaxed">{content.disclosure}</p>
          <Link className="mt-4 inline-block font-semibold text-accent underline underline-offset-4" href="/services">Explore remodeling services</Link>
        </aside>
      </Container>
    </section>
    <ProcessSteps title={content.processTitle} steps={content.process} />
    <HomeownerReviews />
    <FAQAccordion title={content.faqTitle} faqs={content.faqs} />
    <CTABand {...content.cta} />
  </>;
}
