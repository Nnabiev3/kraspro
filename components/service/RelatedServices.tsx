import { readServices } from "@/lib/cms/public";
import ServiceRelatedGrid from "./ServiceRelatedGrid";

const cityDirectories = new Set(["power-washing", "basement-remodeling", "kitchen-remodeling", "bathroom-remodeling", "christmas-light-installation"]);

export default async function RelatedServices({ slugs }: { slugs: readonly string[] }) {
  const services = await readServices();
  const items = slugs.flatMap(slug => services.filter(service => service.slug === slug).map(service => {
    const href = "/services/" + service.slug;
    return { service, href, description: service.heroSubhead, cityHref: cityDirectories.has(slug) ? href + "#service-cities" : undefined };
  }));
  return <ServiceRelatedGrid items={items} title="Related Services" directoryAnchor />;
}
