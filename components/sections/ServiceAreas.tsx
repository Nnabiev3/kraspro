import { MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getServiceAreaLinks } from "@/data/site";
import { serviceAreaCoordinates } from "@/data/service-area-coordinates";
import ServiceAreaMap from "./ServiceAreaMap";

/** Lists the areas configured for KrasPro. */
export default function ServiceAreas({ title, description, mapTitle, location }: { title: string; description: string; mapTitle: string; location: string }) {
  const areas = getServiceAreaLinks();
  const markers = areas.flatMap(({ name, href }) => {
    const coordinates = serviceAreaCoordinates[name];
    return coordinates ? [{ name, coordinates, href: href.startsWith("/service-areas#") ? undefined : href }] : [];
  });
  const mapLabel = mapTitle && mapTitle !== "Map of Reisterstown, Maryland" ? mapTitle : "Map of Maryland Service Areas";

  return (
    <section aria-label="Service areas" className="bg-canvas py-10 md:py-16">
      <Container>
        <SectionHeading title={title} description={description.replaceAll("{location}", () => location)} />
        <ul className="grid grid-cols-2 gap-x-3 md:flex md:flex-wrap md:gap-3">
          {areas.map(({ name, href }) => (
            <li key={name}>
              <a href={href} className="flex min-h-11 w-full items-center gap-1.5 border-b border-line py-1.5 text-[0.9375rem] font-semibold leading-snug text-ink transition-colors hover:border-control hover:bg-wash md:inline-flex md:w-auto md:rounded-full md:border md:bg-panel md:px-3 md:py-0 md:text-sm">
                <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-accent" />{name}
              </a>
            </li>
          ))}
        </ul>
        {markers.length > 0 && <ServiceAreaMap title={mapLabel} markers={markers} />}
      </Container>
    </section>
  );
}
