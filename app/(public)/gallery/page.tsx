import HomeownerReviews from "@/components/sections/HomeownerReviews";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Hero from "@/components/sections/Hero";
import { generatedHeroPhoto } from "@/data/hero-photos";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { preservePhotoDetails, readGeneral, readHome } from "@/lib/cms/public";
import { pageMetadata } from "@/lib/seo";

const description = "Browse photos of completed and in-progress remodeling projects from KrasPro.";

export async function generateMetadata() {
  const [content, general] = await Promise.all([readHome(), readGeneral()]);
  return pageMetadata(
    `${content.galleryTitle} | ${general.name}`,
    description,
    "/gallery",
    general.name,
    generatedHeroPhoto("gallery"),
  );
}

export default async function GalleryPage() {
  const content = await readHome();
  const photos = preservePhotoDetails(content.gallery);
  const projectPhoto = photos.find(photo => !photo.isPlaceholder);
  if (!projectPhoto) notFound();
  const background = generatedHeroPhoto("gallery");

  return <>
    <Hero eyebrow="KrasPro LLC · Maryland" title={content.galleryTitle} description={description}
      image={background ?? projectPhoto}
      breadcrumb={<Breadcrumbs current={{ label: "Gallery", href: "/gallery" }} inline />}
      workHref="#project-photos" workLabel="Browse Project Photos" />
    <ProjectGallery id="project-photos" title="KrasPro Project Photos" photos={photos} />
    <HomeownerReviews />
  </>;
}
