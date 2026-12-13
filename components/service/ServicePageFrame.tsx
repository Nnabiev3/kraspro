import type { ComponentProps, ReactNode } from "react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Hero from "@/components/sections/Hero";
import ProjectGallery from "@/components/sections/ProjectGallery";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABand from "@/components/sections/CTABand";
import Container from "@/components/ui/Container";

type Props = {
  breadcrumb: ComponentProps<typeof Breadcrumbs>;
  hero: ComponentProps<typeof Hero>;
  gallery: Omit<ComponentProps<typeof ProjectGallery>, "id" | "variant">;
  galleryNote?: ReactNode;
  structuredData: ReactNode;
  intro: ReactNode;
  checks?: ReactNode;
  process?: ReactNode;
  faq: ComponentProps<typeof FAQAccordion>;
  quote: ComponentProps<typeof CTABand>;
  legacyQuoteAnchor?: boolean;
  related: ReactNode;
  areas: ReactNode;
};

/** Server composition boundary for the shared service sections, including asynchronous CMS sections. */
export default async function ServicePageFrame({
  breadcrumb, hero, gallery, galleryNote, structuredData, intro, checks, process, faq, quote,
  legacyQuoteAnchor, related, areas,
}: Props) {
  const galleryPhotos = gallery.photos ?? [];
  const photos = galleryPhotos.filter(photo => photo.src !== hero.image.src);
  return (
    <div className="service-page">
      {structuredData}
      <Hero {...hero} servicePresentation breadcrumb={<Breadcrumbs {...breadcrumb} inline />} />
      {galleryPhotos.length > 0 && (
        <div id="project-photos" className="service-anchor">
          {photos.length > 0
            ? <ProjectGallery {...gallery} photos={photos} variant="service" />
            : <Container className="pt-6"><h2 className="font-heading font-semibold text-ink">{gallery.title}</h2></Container>}
          {galleryNote}
        </div>
      )}
      {intro}
      {checks}
      {process}
      <FAQAccordion {...faq} servicePresentation />
      <div id="quote" className="service-anchor" tabIndex={-1}>
        {legacyQuoteAnchor && <span id="request-quote" className="service-anchor block" />}
        <CTABand {...quote} servicePresentation />
      </div>
      {related}
      <div id="areas" className="service-anchor" tabIndex={-1}>{areas}</div>
    </div>
  );
}
