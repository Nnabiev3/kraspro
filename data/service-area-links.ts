import { getActiveServiceLocations, serviceLocationPath } from "./service-locations";
import type { ServiceAreaLink } from "./site";

/** Preserve the service links previously published in each context. Additional cities link to their hub or coverage entry. */
export function getServiceAreaHrefFor(serviceSlug: string, context?: { currentSlug: string; nearby?: readonly string[] }) {
  const routes = new Map(getActiveServiceLocations(serviceSlug)
    .filter(entry => !context || (
      entry.locationSlug !== context.currentSlug && (!context.nearby || context.nearby.includes(entry.locationSlug))
    ))
    .map(entry => [entry.location.name, serviceLocationPath(entry)]));
  return (city: ServiceAreaLink) => routes.get(city.name) ?? city.href;
}

