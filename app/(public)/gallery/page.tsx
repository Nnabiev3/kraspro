import { notFound } from "next/navigation";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { preservePhotoDetails, readGeneral, readHome } from "@/lib/cms/public";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const [content, general] = await Promise.all([readHome(), readGeneral()]);
  return pageMetadata(
    `${content.galleryTitle} | ${general.name}`,
    "Browse photos of completed and in-progress remodeling projects from KrasPro.",
    "/gallery",
    general.name,
  );
}

export default async function GalleryPage() {
  const content = await readHome();
  const photos = preservePhotoDetails(content.gallery);
  if (!photos.some(photo => !photo.isPlaceholder)) notFound();

  return <ProjectGallery title={content.galleryTitle} photos={photos} pageHeading />;
}
