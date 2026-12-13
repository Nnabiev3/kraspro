import type { ReactNode } from "react";
import FaqJsonLd from "@/components/seo/FaqJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import BenefitsGrid from "@/components/sections/BenefitsGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { EditedService } from "@/lib/cms/public";
import RelatedServices from "./RelatedServices";
import SubServiceList from "./SubServiceList";
import LocationLinks from "@/components/location/LocationLinks";
import ServiceJumpLink from "./ServiceJumpLink";
import ServicePageFrame from "./ServicePageFrame";

export default function ServicePageLayout({ service, quoteForm }: { service: EditedService; quoteForm?: ReactNode }) {
  const photos = service.gallery ?? [];
  return <ServicePageFrame
    breadcrumb={{ parents: [{ label: "Services", href: "/services" }], current: { label: service.navLabel, href: "/services/" + service.slug } }}
    structuredData={<><ServiceJsonLd service={service} /><FaqJsonLd faqs={service.faqs} /></>}
    hero={{ eyebrow: "KrasPro LLC", title: service.h1, description: service.heroSubhead, image: service.heroImage, workHref: photos.length ? "#project-photos" : undefined }}
    gallery={{ photos, title: service.navLabel + " Photos" }}
    intro={<section aria-label="About this service" className="service-section bg-canvas">
      <Container className={service.subServices?.length ? "service-intro" : undefined}>
        <div>
          <SectionHeading title={service.introTitle || "About Our " + service.navLabel + " Service"} />
          <div className="service-prose space-y-4 text-copy">
            {service.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className="service-intro-options">
          <SubServiceList items={service.subServices} />
          <ServiceJumpLink targetId="areas" href="/service-areas" className="mt-4 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
            See where we work in Maryland
          </ServiceJumpLink>
        </div>
      </Container>
    </section>}
    checks={<BenefitsGrid title={service.benefitsTitle ?? "Benefits"} benefits={service.benefits} servicePresentation />}
    process={<ProcessSteps title={service.processTitle} steps={service.process} servicePresentation />}
    faq={{ title: service.faqTitle, faqs: service.faqs }}
    quote={{ ...service.cta, children: quoteForm }}
    related={<RelatedServices slugs={service.related} />}
    areas={<LocationLinks serviceSlug={service.slug} servicePresentation />}
  />;
}
