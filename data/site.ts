// ==========================================
// TYPES & INTERFACES
// ==========================================

import { locations, locationPath } from "./locations";

export type Coordinates = [latitude: number, longitude: number];

// Current cities and CDPs use Census TIGERweb internal points. Unincorporated
// communities use USGS GNIS populated-place locations. Lutherville-Timonium
// uses the Census 2000 reference point for the combined CDP.
export const serviceAreaCoordinates = {
  Baltimore: [39.3000606, -76.6105181],
  "Bel Air": [39.5349419, -76.3463230],
  Bethesda: [38.9872924, -77.1186117],
  Catonsville: [39.2641639, -76.7424420],
  "College Park": [38.9966919, -76.9364073],
  Columbia: [39.2011460, -76.8590498],
  Dundalk: [39.2672669, -76.4976005],
  "Ellicott City": [39.2758089, -76.8344269],
  Essex: [39.3003410, -76.4427209],
  Finksburg: [39.49278, -76.88944],
  Frederick: [39.4385283, -77.4116870],
  "Glen Burnie": [39.1562712, -76.6069956],
  Hanover: [39.19288, -76.724137],
  Laurel: [39.0950255, -76.8610960],
  "Lutherville-Timonium": [39.436456, -76.618461],
  "Mt. Airy": [39.3746930, -77.1538072],
  "Owings Mills": [39.4104939, -76.7893710],
  Parkton: [39.6409378, -76.6591376],
  Phoenix: [39.51639, -76.61611],
  Pikesville: [39.3916599, -76.6996387],
  Reisterstown: [39.4529232, -76.8158741],
  Rockville: [39.0836661, -77.1555855],
  Severn: [39.1355786, -76.6956002],
  "Silver Spring": [39.0024409, -77.0207908],
  Sparks: [39.5309390, -76.6458043],
  Towson: [39.3942100, -76.6177512],
  Westminster: [39.5791541, -77.0066906],
} satisfies Record<string, Coordinates>;

export const serviceAreasCopy = {
  heading: "Where We Work",
  subheading: "Based in {location}. Ask us about your project and location.",
  mapTitle: "Map of Maryland Service Areas",
  findService: "Find this service near you",
  deckBuilding: "Deck Building Service Areas",
  nearby: "Explore nearby communities",
  nearbyTowns: "Nearby towns",
  chooseCommunity: "Choose your community to explore the work and plan your next step.",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export type TrustFlags = {
  licensed: boolean;
  insured: boolean;
  noCommissionSales: boolean;
  photoEvidence: boolean;
  itemizedQuotes: boolean;
  cleanJobSites: boolean;
};

export type TrustText = {
  licensed: string;
  insured: string;
  noCommissionSales: string;
  photoEvidence: string;
  itemizedQuotes: string;
  cleanJobSites: string;
};

export type SiteConfig = {
  name: string;
  location: string;
  phone: string;
  email: string;
  streetAddress: string;
  postalCode: string;
  hours: string;
  licenseNumber: string;
  epaCertification: string;
  responseTime: string;
  reviewUrl: string;
  story: string;
  financing: string;
  siteUrl: string;
  trust: TrustFlags;
  trustText: TrustText;
  navigation: NavItem[];
  serviceAreas: string[];
  sameAs: string[];
};

// ==========================================
// SITE CONFIGURATION (Single Source of Truth)
// ==========================================

export const site: SiteConfig = {
  // --- Basic Info ---
  name: "KrasPro LLC",
  location: "Reisterstown, Baltimore County, Maryland",

  // --- Contact Info ---
  phone: "+1-410-967-6363",
  email: "TODO_OWNER: email",
  streetAddress: "TODO_OWNER: street address",
  postalCode: "TODO_OWNER: ZIP code",
  hours: "TODO_OWNER: business hours",
  responseTime: "TODO_OWNER: response time",

  // --- Credentials ---
  licenseNumber: "151858",
  epaCertification: "TODO_OWNER: EPA Lead-Safe certification if applicable",

  // --- Content ---
  reviewUrl: "TODO_OWNER: review URL",
  story: "TODO_OWNER: company story",
  financing: "TODO_OWNER: confirm financing partner, terms and disclosures",
  siteUrl: "https://kraspro.opora-money.workers.dev",

  // --- Trust Flags (Config-driven claims) ---
  trust: {
    licensed: true,
    insured: true,
    noCommissionSales: true,
    photoEvidence: true,
    itemizedQuotes: true,
    cleanJobSites: true,
  },
  trustText: {
    licensed: "Licensed in Maryland",
    insured: "Insured",
    noCommissionSales: "No-Commission Sales",
    photoEvidence: "Photo Evidence First",
    itemizedQuotes: "Itemized, Written Quotes",
    cleanJobSites: "Clean Job Sites",
  },

  // --- Navigation ---
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Service Areas", href: "/service-areas" },
    { label: "Financing", href: "/financing" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ],

  // --- Service Areas ---
  serviceAreas: Object.keys(serviceAreaCoordinates),

  sameAs: [], // Add social media links here later (e.g., ["https://facebook.com/..."])
};

// ==========================================
// HELPER FUNCTIONS
// ==========================================

export const isConfirmed = (value: string): boolean => {
  const placeholderPrefix = "TODO_" + "OWNER:";
  return Boolean(value) && !value.includes(placeholderPrefix);
};

export type ServiceAreaLink = {
  name: string;
  href: string;
};

export function serviceAreaId(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Links detailed communities to their hubs and other coverage areas to the directory. */
export function getServiceAreaLinks(): (ServiceAreaLink & { coordinates: Coordinates })[] {
  return Object.entries(serviceAreaCoordinates)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([name, coordinates]) => ({
      coordinates,
      name,
      href: (() => {
        const location = locations.find(item => item.name === name && item.status !== "draft");
        return location ? locationPath(location) : `/service-areas#${serviceAreaId(name)}`;
      })(),
    }));
}
