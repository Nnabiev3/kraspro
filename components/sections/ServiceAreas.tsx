import { MapPin } from "lucide-react";
import { useId, type CSSProperties } from "react";
import Container from "@/components/ui/Container";
import { getServiceAreaLinks, serviceAreasCopy, site, type ServiceAreaLink } from "@/data/site";
import ServiceAreaMapClient from "./ServiceAreaMapClient";
import ServiceAreaListToggle from "./ServiceAreaListToggle";

const MOBILE_CITY_LIMIT = 20;

type Props = {
  id?: string;
  currentCity?: string;
  heading?: string;
  subheading?: string;
  mapTitle?: string;
  getHref?: (city: ServiceAreaLink) => string;
};

export default function ServiceAreas({
  id, currentCity, heading = serviceAreasCopy.heading,
  subheading = serviceAreasCopy.subheading.replace("{location}", site.location),
  mapTitle = serviceAreasCopy.mapTitle, getHref,
}: Props) {
  const titleId = useId();
  const cities = getServiceAreaLinks().map(city => ({ ...city, href: getHref?.(city) ?? city.href }));
  const listId = `${titleId}-cities`;
  const currentIndex = cities.findIndex(city => city.name === currentCity);
  const rows = {
    "--rows-2-compact": Math.ceil(Math.min(cities.length, MOBILE_CITY_LIMIT) / 2),
    "--rows-2": Math.ceil(cities.length / 2),
    "--rows-3": Math.ceil(cities.length / 3),
    "--rows-9": Math.ceil(cities.length / 9),
  } as CSSProperties;

  return <section id={id} aria-labelledby={titleId} className="service-areas-block bg-canvas" data-service-areas>
    <Container className="service-areas-inner">
      <div className="service-areas-heading">
        <h2 id={titleId} className="font-heading font-semibold text-ink">{heading}</h2>
        {subheading && <p className="text-copy">{subheading}</p>}
      </div>
      <ServiceAreaMapClient title={mapTitle} markers={cities} currentCity={currentCity} />
      <div className="service-areas-directory-heading">
        <h3>Cities we serve</h3>
      </div>
      <ul id={listId} className="service-areas-cities" style={rows} aria-label="Maryland cities" role="list">
        {cities.map((city, index) => <li key={city.name} data-extra-area={
          index >= MOBILE_CITY_LIMIT - Number(currentIndex >= MOBILE_CITY_LIMIT) && index !== currentIndex ? "" : undefined
        }>
          <a data-area-city={city.name} data-long-name={city.name.length >= 19 ? "" : undefined} href={city.href}
            aria-current={currentCity === city.name ? "page" : undefined} className="service-areas-city">
            <MapPin aria-hidden="true" /><span>{city.name}</span>
          </a>
        </li>)}
      </ul>
      {cities.length > MOBILE_CITY_LIMIT && <ServiceAreaListToggle listId={listId} compactCount={MOBILE_CITY_LIMIT} totalCount={cities.length} />}
    </Container>
  </section>;
}
