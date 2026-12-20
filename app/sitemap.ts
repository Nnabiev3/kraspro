import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { cityHubs, isHubIndexable } from "@/data/geo";
import { locationPath } from "@/data/locations";
import { getGeoRoutes } from "@/data/service-locations";
import { siteBaseUrl, siteIsPreview } from "@/lib/seo";

const corePaths = ["/", "/services", "/service-areas", "/about", "/financing", "/gallery", "/reviews", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteBaseUrl();
  if (!base || siteIsPreview()) return [];

  const hubPaths = new Set(cityHubs.map(locationPath));
  const servicePaths = services.map(({ slug }) => `/services/${slug}`);
  const geoPaths = getGeoRoutes().filter(route => route.status === "published"
    && (route.kind !== "service" || route.entry.localGuide?.indexable !== false)
    && !hubPaths.has(route.path)).map(route => route.path);
  const indexedHubs = cityHubs.filter(isHubIndexable).map(locationPath);

  // Filesystem mtimes are not a publication history for CMS content.
  const paths = new Set([...corePaths, ...servicePaths, ...geoPaths, ...indexedHubs]);
  return [...paths].map(path => ({ url: new URL(path, base).href }));
}
