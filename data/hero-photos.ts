import generated from "./hero-photo-files.json";
import type { Service } from "./services";

type HeroImage = Service["heroImage"];
const files: Record<string, string> = generated;
const editorialAlt: Readonly<Record<string, string>> = {
  "/images/geo/historic-window-restoration-phoenix.webp": "Illustration of a rain-damp wood sash and sill under a shaded porch",
  "/images/geo/historic-window-restoration-pikesville.webp": "Illustration of the three sides and shared sill of a wood bay window on a brick house",
  "/images/geo/historic-window-restoration-reisterstown.webp": "Illustration of an arched wood sash and curved trim on a clapboard wall",
};

export function isEditorialHeroIllustration(src: string): boolean {
  return Object.hasOwn(editorialAlt, src);
}

export function generatedHeroPhoto(key: string): HeroImage | undefined {
  const src = files[key];
  if (!src) return undefined;
  const alt = editorialAlt[src] ?? (key.startsWith("historic-window-restoration-")
    ? "Illustration of traditional window details on an older house"
    : "Illustrative Maryland home remodeling photograph");
  return { src, alt };
}

export function pageHeroPhoto(image: HeroImage, key: string, previous: string, fallbackKey?: string): HeroImage {
  if (image.src !== previous) return image;
  return generatedHeroPhoto(key) ?? (fallbackKey ? generatedHeroPhoto(fallbackKey) : undefined) ?? image;
}

export function isGeneratedHeroPhoto(image: HeroImage): boolean {
  return image.src.startsWith("/images/hero/pages/") || image.src.startsWith("/images/geo/");
}

export function heroPhotoForSharing(path: string): HeroImage | undefined {
  if (path === "/") return;
  const slug = path.split("/").at(-1) ?? "";
  const city = /^home-remodeling-(.+)-md$/.exec(slug);
  return generatedHeroPhoto(city ? `city-${city[1]}` : slug.replace(/-md$/, ""));
}
