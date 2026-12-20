import HomeownerReviews from "@/components/sections/HomeownerReviews";
import type { ComponentProps, ReactNode } from "react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Hero from "@/components/sections/Hero";
import ProjectGallery from "@/components/sections/ProjectGallery";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABand from "@/components/sections/CTABand";
import { visibleProjectPhotos } from "@/data/projects";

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
  const photos = visibleProjectPhotos(gallery.photos ?? [], hero.image.src);
  return (
    <div className="service-page">
      {structuredData}
      <Hero {...hero} workHref={hero.workHref === "#project-photos" && !photos.length ? undefined : hero.workHref}
        servicePresentation breadcrumb={<Breadcrumbs {...breadcrumb} inline />} />
      {photos.length > 0 && (
        <div id="project-photos" className="service-anchor">
          <ProjectGallery {...gallery} photos={photos} variant="service" />
          {galleryNote}
        </div>
      )}
      {intro}
      {checks}
      {process}
      <HomeownerReviews />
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
