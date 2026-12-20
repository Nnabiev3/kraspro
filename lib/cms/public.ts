import "server-only";
import { cache } from "react";
import { site } from "@/data/site";
import { heroPhotoForSharing } from "@/data/hero-photos";
import { services, type Service } from "@/data/services";
import { servicePhotos, projects, type Project } from "@/data/projects";
import { reviewsForDisplay } from "@/data/reviews";
import { pageMetadata } from "@/lib/seo";
import { applyEditorialDefaults, homeDefaults, pageDocumentId, reviewsDefaults, serviceDefaults } from "./pages";
import { footerDefaults, generalDefaults, headerDefaults, publicQuoteLabel } from "./settings";
import { loadContent } from "./storage";

export const readGeneral = cache(() => loadContent("general", generalDefaults));
export const readHeader = cache(async () => {
  const header = await loadContent("header", headerDefaults);
  return {
    ...header,
    quote: { ...header.quote, label: publicQuoteLabel(header.quote.label) },
    mobileQuote: publicQuoteLabel(header.mobileQuote),
  };
});

export const readFooter = cache(async () => {
  const footer = await loadContent("footer", footerDefaults);
  return { ...footer, quote: { ...footer.quote, label: publicQuoteLabel(footer.quote.label) } };
});

export async function readSite() {
  return { ...site, ...await readGeneral() };
}

export async function readPage<T extends object>(path: string, defaults: T) {
  const content = await loadContent(pageDocumentId(path), defaults);
  return applyEditorialDefaults(path, content, defaults);
}

export const readHome = cache(() => readPage("/", homeDefaults));
export const readReviews = cache(async () => {
  const content = await readPage("/reviews", reviewsDefaults);
  return { ...content, reviews: reviewsForDisplay(content.reviews, content.reviewBlockEnabled) };
});

export async function editedMetadata(path: string, defaults: { metaTitle: string; metaDescription: string }) {
  const [content, general] = await Promise.all([readPage(path, defaults), readGeneral()]);
  const share = (content as typeof content & { shareImage?: { src: string; alt: string } }).shareImage;
  return pageMetadata(content.metaTitle, content.metaDescription, path, general.name, share?.src ? share : heroPhotoForSharing(path));
}

export function preservePhotoDetails(photos: Project[], originals: readonly Project[] = projects) {
  return photos.map(photo => ({ ...originals.find(original => original.src === photo.src), ...photo }));
}

export type EditedService = ReturnType<typeof serviceDefaults> & {
  slug: string;
  heroImage: Service["heroImage"];
  gallery: Project[];
};

function mergeService(service: Service, content: ReturnType<typeof serviceDefaults>): EditedService {
  return {
    ...content,
    slug: service.slug,
    heroImage: {
      ...(service.heroImage.src === content.heroImage.src ? service.heroImage : {}),
      ...content.heroImage,
    },
    gallery: preservePhotoDetails(content.gallery, servicePhotos[service.slug]),
  };
}

export const readServices = cache(async () => {
  return Promise.all(services.map(async service => mergeService(service, await readPage(`/services/${service.slug}`, serviceDefaults(service)))));
});

export async function readService(service: Service) {
  const catalog = await readServices();
  return catalog.find(item => item.slug === service.slug) ?? mergeService(service, serviceDefaults(service));
}
