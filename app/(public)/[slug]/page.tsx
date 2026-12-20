import { notFound } from "next/navigation";
import CityHubLayout from "@/components/location/CityHubLayout";
import LocationPageLayout from "@/components/location/LocationPageLayout";
import LocationServicePageLayout from "@/components/service/LocationServicePageLayout";
import { cityHubs, findCityHub, isHubIndexable } from "@/data/geo";
import { locationPath } from "@/data/locations";
import { getGeoRoutes } from "@/data/service-locations";
import { cityDefaults, cityHubDefaults, geoServiceDefaults } from "@/lib/cms/pages";
import { editedMetadata, readPage, readService } from "@/lib/cms/public";

export const dynamicParams = false;
export function generateStaticParams() {
  const paths = new Set([...getGeoRoutes().map(route => route.path), ...cityHubs.map(locationPath)]);
  return Array.from(paths, path => ({ slug: path.slice(1) }));
}

function resolve(slug: string) {
  return getGeoRoutes().find(item => item.path === `/${slug}`);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = findCityHub(`/${slug}`);
  if (city) {
    const metadata = await editedMetadata(locationPath(city), cityHubDefaults(city));
    return isHubIndexable(city) ? metadata : { ...metadata, robots: { index: false, follow: true } };
  }
  const route = resolve(slug);
  if (!route) return {};
  const metadata = await editedMetadata(route.path, route.kind === "location" ? cityDefaults(route.location) : geoServiceDefaults(route.entry, route.location, route.service));
  if (route.status !== "published" || (route.kind === "service" && route.entry.localGuide?.indexable === false)) {
    return { ...metadata, robots: { index: false, follow: true } };
  }
  return metadata;
}

export default async function GeoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = findCityHub(`/${slug}`);
  if (city) return <CityHubLayout city={city} />;
  const route = resolve(slug);
  if (!route) notFound();
  if (route.kind === "location") {
    const content = await readPage(route.path, cityDefaults(route.location));
    return <LocationPageLayout location={route.location} content={content} />;
  }

  const [content, service] = await Promise.all([
    readPage(route.path, geoServiceDefaults(route.entry, route.location, route.service)),
    readService(route.service),
  ]);
  return <LocationServicePageLayout entry={route.entry} location={route.location} service={service} content={content} />;
}
