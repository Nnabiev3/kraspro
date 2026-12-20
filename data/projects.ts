export type Photo = { src: string; alt: string; isPlaceholder?: boolean; tone?: "daylight" | "interior" };
export type Project = Photo & { title: string; portrait?: boolean; position?: string };

/** Excludes placeholders, invalid empty entries, and any photo already used as the cover. */
export function visibleProjectPhotos<T extends Photo>(photos: readonly T[], coverSrc?: string): T[] {
  const seen = new Set(coverSrc ? [coverSrc.trim()] : []);
  return photos.filter(photo => {
    const src = photo.src?.trim();
    if (photo.isPlaceholder || !src || seen.has(src)) return false;
    seen.add(src);
    return true;
  });
}

export const deckCover: Project = {
  title: "Raised deck with black railings",
  src: "/images/projects/kraspro/deck-railings.jpg",
  alt: "Raised deck with black railings, a blue umbrella and white trim",
  tone: "daylight",
};

const deckOverview: Project = {
  title: "Deck viewed from the yard",
  src: "/images/projects/kraspro/deck-overview.jpg",
  alt: "Two outdoor levels with black railings and a blue umbrella, seen from the yard",
  position: "50% 52%",
  tone: "daylight",
};

const bayWindowInstallation: Project = {
  title: "Bay window installation in progress",
  src: "/images/projects/kraspro/bay-window-installation.jpg",
  alt: "White bay window with ladders on either side against beige siding",
  portrait: true,
  position: "50% 47%",
  tone: "daylight",
};

export const servicePhotos: Partial<Record<string, readonly Project[]>> = {
  "deck-building": [
    deckCover,
    deckOverview,
    {
      title: "Decking installation in progress",
      src: "/images/projects/kraspro/deck-installation.jpg",
      alt: "Deck boards with tools and offcuts visible during installation",
      tone: "daylight",
    },
  ],
  "window-door-renewal": [
    {
      title: "Replacement window in a stone wall",
      src: "/images/projects/kraspro/stone-house-window.jpg",
      alt: "White replacement window in a stone opening with the manufacturer label still on the glass",
      portrait: true,
      tone: "daylight",
    },
    bayWindowInstallation,
  ],
  "bathroom-remodeling": [
    {
      title: "Shower tile installation in progress",
      src: "/images/projects/kraspro/shower-tiling.jpg",
      alt: "Shower wall with large format tile, blue leveling clips and a recessed niche during installation",
      portrait: true,
      position: "50% 32%",
      tone: "interior",
    },
    {
      title: "Shower niche during tiling",
      src: "/images/projects/kraspro/shower-niche.jpg",
      alt: "Close view of the recessed shower niche with unfinished tile and leveling clips",
      portrait: true,
      tone: "interior",
    },
  ],
};

export const archivePortfolio = {
  deckFinish: {
    title: "Brown deck with white railings",
    src: "/images/projects/kraspro/deck-white-railings.webp",
    alt: "Wide brown deck boards and white railings beside a wooded yard",
    portrait: true, tone: "daylight",
  },
  deckFraming: {
    title: "Deck framing in progress",
    src: "/images/projects/kraspro/deck-framing.webp",
    alt: "Wood deck posts and beams during framing, with ladders beside the house",
    tone: "daylight",
  },
  stoneFacade: {
    title: "White window in a stone gable",
    src: "/images/projects/kraspro/stone-gable-window.webp",
    alt: "White-trimmed window in a stone gable, photographed from below",
    portrait: true, tone: "daylight",
  },
} satisfies Record<string, Project>;

/** Match only the old seeded list, including its captions; editor changes are left alone. */
export function isSharedServicePortfolio(photos: readonly Project[], service: string, city?: string) {
  const originals = servicePhotos[service];
  if (!originals?.length || photos.length !== originals.length) return false;
  return photos.every(({ src, title, alt }, index) => {
    const original = originals[index];
    const oldCityAlt = city && service === "bathroom-remodeling"
      ? `${original.alt}. Bathroom Remodeling reference for ${city}, MD.` : undefined;
    return src === original.src && title === original.title && (alt === original.alt || alt === oldCityAlt);
  });
}

export function curatedServicePortfolio(photos: readonly Project[], service: string): readonly Project[] {
  if (!isSharedServicePortfolio(photos, service)) return photos;
  if (service === "deck-building") return [archivePortfolio.deckFinish, ...photos, archivePortfolio.deckFraming];
  if (service === "window-door-renewal") return [archivePortfolio.stoneFacade, ...photos.slice(1)];
  return photos;
}

export const projects: Project[] = [
  deckCover,
  // Additional photos from https://www.krasprollc.com/gallery.
  {
    title: "Siding installation",
    src: "/images/projects/siding.jpg",
    alt: "Two-story house with olive siding and cream trim",
    isPlaceholder: false,
  },
  {
    title: "Window installation",
    src: "/images/projects/window.jpg",
    alt: "Pair of white-framed windows in a blue room",
    isPlaceholder: false,
  },
  {
    title: "Entry door installation",
    src: "/images/projects/entry-door.jpg",
    alt: "Wooden double entry doors with arched detailing",
    isPlaceholder: false,
  },
  deckOverview,
  bayWindowInstallation,
];
