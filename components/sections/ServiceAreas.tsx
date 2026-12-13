import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cityHubs } from "@/data/geo";
import { getServiceAreaLinks } from "@/data/site";
import { serviceAreaCoordinates } from "@/data/service-area-coordinates";
import ServiceAreaMap from "./ServiceAreaMap";
import HomeServiceAreaList from "./HomeServiceAreaList";

const featuredAreas = ["Reisterstown", "Owings Mills", "Pikesville", "Towson", "Baltimore", "Catonsville", "Ellicott City", "Columbia"];

/** Lists the areas configured for KrasPro. */
export default function ServiceAreas({ title, description, mapTitle, location }: { title: string; description: string; mapTitle: string; location: string }) {
  const areas = getServiceAreaLinks();
  const priority = [...new Set([
    ...cityHubs.filter(city => city.tier === "A").map(city => city.name),
    ...featuredAreas,
    ...areas.map(area => area.name),
  ])].filter(name => areas.some(area => area.name === name)).slice(0, 8);
  const markers = areas.flatMap(({ name, href }) => {
    const coordinates = serviceAreaCoordinates[name];
    return coordinates ? [{ name, coordinates, href: href.startsWith("/service-areas#") ? undefined : href }] : [];
  });
  const mapLabel = mapTitle && mapTitle !== "Map of Reisterstown, Maryland" ? mapTitle : "Map of Maryland Service Areas";

  return (
    <section aria-label="Service areas" className="bg-canvas py-10 md:py-16">
      <Container>
        <SectionHeading title={title} description={description.replaceAll("{location}", () => location)} />
        <HomeServiceAreaList areas={areas} priority={priority} />
        {markers.length > 0 && <ServiceAreaMap title={mapLabel} markers={markers} />}
      </Container>
    </section>
  );
}
