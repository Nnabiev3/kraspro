import ServiceAreaList from "@/components/service/ServiceAreaList";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { locationPath } from "@/data/locations";
import { findCityHub, isHubIndexable } from "@/data/geo";
import { getActiveLocations, getActiveServiceLocations, serviceLocationPath } from "@/data/service-locations";
import { getServiceAreaLinks } from "@/data/site";

export default function LocationLinks({ serviceSlug, excludeLocation, nearby, servicePresentation = false }: { serviceSlug?: string; excludeLocation?: string; nearby?: readonly string[]; servicePresentation?: boolean }) {
  const locations = getActiveLocations();
  const serviceAreas = new Map((serviceSlug ? getActiveServiceLocations(serviceSlug) : []).map(entry => [entry.location.name, entry]));
  const areas = getServiceAreaLinks().flatMap(area => {
    const entry = serviceAreas.get(area.name);
    const hub = entry?.location.hub ?? locations.find(location => location.name === area.name);
    const slug = entry?.locationSlug ?? hub?.slug;
    const researched = hub && findCityHub(locationPath(hub));
    if (!entry && excludeLocation && researched && !isHubIndexable(researched)) return [];
    if (excludeLocation && (slug === excludeLocation || (serviceSlug ? !entry : !hub))) return [];
    if (nearby && (!slug || !nearby.includes(slug))) return [];
    return [{
      name: area.name,
      region: hub ? `${hub.county}, MD` : "Maryland",
      href: entry ? serviceLocationPath(entry) : excludeLocation && hub ? locationPath(hub) : area.href,
    }];
  });

  if (!areas.length) return null;
  if (servicePresentation) return <section id={serviceSlug && !excludeLocation ? "service-cities" : undefined} className="service-anchor service-section bg-tint">
    <Container>
      <SectionHeading title={serviceSlug === "deck-building" ? "Deck Building Service Areas" : excludeLocation ? "Explore nearby communities" : "Find this service near you"} description="Choose your community to explore the work and plan your next step." />
      <ServiceAreaList count={areas.length}>
        {areas.map(area => <li key={area.name}><Link href={area.href} className="service-area-link text-ink hover:text-accent">{area.name}</Link></li>)}
      </ServiceAreaList>
    </Container>
  </section>;
  return <section id={serviceSlug && !excludeLocation ? "service-cities" : undefined} className="scroll-mt-24 bg-tint py-10 md:py-16">
    <Container>
      <SectionHeading title={serviceSlug === "deck-building" ? "Deck Building Service Areas" : excludeLocation ? "Explore nearby communities" : "Find this service near you"} description="Choose your community to explore the work and plan your next step." />
      <ul className="grid gap-4 sm:grid-cols-3">
        {areas.map(area => <li key={area.name}>
          <Link href={area.href} className="group flex h-full min-h-24 items-center gap-4 rounded-xl border border-line bg-panel p-5 text-ink transition-colors hover:border-accent">
            <MapPin className="size-5 shrink-0 text-accent" aria-hidden="true" />
            <span className="min-w-0 flex-1"><span className="block break-words text-xl font-semibold">{area.name}</span><span className="text-sm text-copy">{area.region}</span></span>
            <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-accent" />
          </Link>
        </li>)}
      </ul>
    </Container>
  </section>;
}
