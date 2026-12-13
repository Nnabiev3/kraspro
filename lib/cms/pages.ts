import { homeFaqs, homeFeaturedServices, homeFinancing, homeHero, homeHeroMobile, homeHeroMobilePhoto, homeProcess, valueProps } from "@/data/home";
import { locationPath, type Location } from "@/data/locations";
import { cityHubs, findCityHub, type CityHub } from "@/data/geo";
import { deckCover, projects, servicePhotos, type Photo } from "@/data/projects";
import { projectGuides } from "@/data/geo-guide-defaults";
import { ru } from "./strings.ru";
import type { HomeCredentialIcon } from "./fields";
import { reviews } from "@/data/reviews";
import { getGeoRoutes, type ServiceLocation, type ServiceLocationArea } from "@/data/service-locations";
import { services, type Service } from "@/data/services";
import { isConfirmed, site } from "@/data/site";

const image = ({ src, alt }: Photo) => ({ src, alt });
const gallery = (slug: string) => (servicePhotos[slug] ?? []).filter(photo => !photo.isPlaceholder).map(({ title, src, alt }) => ({ title, src, alt }));
const metadata = (metaTitle: string, metaDescription: string) => ({ metaTitle, metaDescription, shareImage: { src: "", alt: "" } });
const cta = (title: string, description: string) => ({ title, description });

export const homeDefaults = {
  ...metadata(`Home Remodeling in Reisterstown, MD | ${site.name}`, "KrasPro is a home remodeling and restoration contractor in Reisterstown, Baltimore County. Explore decks, window and door renewal, exterior painting and more."),
  hero: { ...homeHero, image: image(homeHero.image) },
  homeHeroMobile,
  homeHeroMobileImage: homeHeroMobilePhoto.src,
  homeCredentials: {
    since: "In business since 2008",
    sinceIcon: "calendar" as HomeCredentialIcon,
    insurance: "$1,000,000 liability insurance",
    insuranceIcon: "shield-check" as HomeCredentialIcon,
    financingLabel: "0% financing",
  },
  badgesTitle: "Credentials and Coverage",
  homeBadges: [
    { src: "/images/sertificates/epa.avif", alt: "EPA Lead-Safe Certified", mobileEpaBadge: true },
    { src: "/images/sertificates/fully-insured.avif", alt: "Fully Insured for Your Protection", mobileEpaBadge: false },
  ],
  homeStandard: {
    title: "The KrasPro Standard",
    cards: valueProps.map(({ title, description }) => ({ title, description })),
  },
  homeConcerns: {
    title: "Hiring a Contractor Shouldn't Feel Like a Gamble",
    cards: [
      { title: "A one-number quote", description: "A single total leaves you guessing about the work and materials it covers." },
      { title: "Nobody inspected the work area", description: "Details like soft trim or loose deck boards are easy to miss without a closer look." },
      { title: "Pressure to decide today", description: "You should have time to read the scope and ask questions before committing." },
      { title: "A mess left behind", description: "It helps to agree upfront on how the crew will protect your home and clean up." },
    ],
  },
  homeFinancing,
  homeAreas: {
    title: "Where We Work",
    description: "Based in {location}. Ask us about your project and location.",
    mapTitle: "Map of Maryland Service Areas",
  },
  homeWeather: {
    title: "What Maryland Weather Does to Your Home’s Exterior",
    weatherCards: [
      {
        title: "Freeze-thaw cycles",
        description: "Water can freeze in small cracks and widen them as it expands. On decks, repeated wetting and drying can also split boards and wear the finish.",
        link: { label: "Deck Building", href: "/services/deck-building" },
      },
      {
        title: "Summer humidity",
        description: "Wood trim and siding can swell as they take on moisture. Paint may peel or blister when moisture stays behind the finish.",
        link: { label: "Exterior Painting & Carpentry", href: "/services/exterior-painting-carpentry" },
      },
      {
        title: "Wind-driven rain",
        description: "Storms can push rain through gaps around windows and where siding meets trim. Check for fresh water stains and peeling paint near window openings.",
        link: { label: "Window & Door Renewal", href: "/services/window-door-renewal" },
      },
    ],
  },
  homeContact: {
    title: "Get in Touch",
    callLabel: "Call us",
    formLabel: "Send project details",
    emailLabel: "Email us",
  },
  galleryTitle: "Exterior Projects",
  gallery: projects.map(({ title, src, alt }) => ({ title, src, alt })),
  featured: homeFeaturedServices.map(({ slug, description }) => ({ slug, description })),
  windowCardImage: {
    src: "/images/services/window-card.webp",
    alt: "White-framed windows and a dark front door on a house with gray siding.",
  },
  processTitle: "How Your Project Works",
  process: homeProcess,
  faqTitle: "Frequently Asked Questions",
  faqs: homeFaqs,
  cta: cta("Tell Us About Your Project", "Share what needs attention or what you want to change. We'll help you understand the next step."),
};

export const aboutDefaults = {
  ...metadata("About KrasPro LLC | Maryland Home Remodeling", "Meet KrasPro LLC, a Maryland home remodeling and restoration contractor. See how we inspect the work, prepare a written quote and serve local homeowners."),
  title: "About KrasPro LLC",
  introduction: "KrasPro LLC is a home remodeling and restoration contractor based in {location}. We work on decks, exterior woodwork, windows and doors, as well as kitchens, bathrooms and basements.",
  approach: "Our first step is to look at what you have, what you want to change and what can stay. We use that conversation to define the work and put the proposed scope in writing.",
  story: isConfirmed(site.story) ? site.story : "",
  image: { src: "/images/projects/siding.jpg", alt: "Two-story home with olive siding and cream trim" },
  caption: "Siding installation from the KrasPro work gallery.",
  processTitle: "From First Contact to a Quote",
  process: homeProcess.slice(0, 3),
  quoteTitle: "What Is in Your Written Quote?",
  quoteDescription: "The quote describes the proposed scope so you can see what the work covers and ask about any options or work outside that scope before making a decision.",
  commitments: valueProps.filter(item => item.key === "noCommissionSales" || item.key === "cleanJobSites").map(item => item.description),
  areasTitle: "Where We Work",
  areasDescription: "{company} serves homeowners in Maryland. Share your ZIP code so we can confirm whether we cover your address.",
  cta: cta("Tell Us About Your Home", "Share what needs attention and what you would like to change."),
};

export const contactDefaults = {
  ...metadata("Contact KrasPro LLC | Request a Free Quote", "Contact KrasPro LLC about your home project in Maryland and request a free quote."),
  title: "Request a Free Quote",
  contactsTitle: "Contact Us",
  nextTitle: "What Happens Next",
  nextDescription: "We review your project details and contact you to discuss the next step.",
  coverageLink: { label: "See the Maryland communities we serve", href: "/service-areas" },
};

export const financingDefaults = {
  ...metadata("Financing Information | KrasPro LLC", "Learn what to ask about financing for a home remodeling project in Maryland."),
  title: "Financing Your Exterior Project",
  introduction: "Financing may let you pay for a larger project over time. Ask about availability and review all terms before deciding.",
  disclosure: "Financing availability is subject to credit approval.",
  processTitle: "What to Expect",
  process: [
    { title: "Discuss your project", description: "Tell us what work you are considering." },
    { title: "Ask about options", description: "Review availability and any application requirements." },
    { title: "Review the details", description: "Read the terms and disclosures before deciding." },
  ],
  faqTitle: "Financing Questions",
  faqs: [
    { question: "Is financing available for my project?", answer: "Contact us to discuss availability for your project. Financing availability is subject to credit approval." },
    { question: "What should I review before applying?", answer: "Review the full written terms, payment obligations and disclosures before making a decision." },
    { question: "Do I have to use financing?", answer: "You can discuss payment options and choose the approach that suits your circumstances." },
  ],
  cta: cta("Talk About Your Project", "Contact us to discuss your project and financing availability."),
};

export const reviewsDefaults = {
  ...metadata("Homeowner Reviews | KrasPro LLC", "Read homeowner feedback about KrasPro LLC home remodeling and restoration services."),
  title: "Homeowner Reviews",
  emptyText: "Reviews coming soon. Have we worked on your home? Share your experience.",
  reviews,
};

export const privacyDefaults = {
  ...metadata("Privacy Policy | KrasPro LLC", "Read the KrasPro LLC privacy policy."),
  title: "Privacy Policy",
  paragraphs: [
    "This policy is being prepared and requires owner review before launch.",
    "When you contact us, you provide information about yourself and your project. Contact us with questions about how your information is handled.",
  ],
};

export const servicesDefaults = {
  ...metadata("Home Remodeling & Restoration Services | KrasPro LLC", "Explore KrasPro services in Maryland, including decks, painting, restoration, interior remodeling, power washing and Christmas lights."),
  title: "Home Remodeling & Restoration in Maryland",
  introduction: "Explore remodeling, restoration and seasonal services for your home.",
  listTitle: "Our Services",
  cta: cta("Not Sure What You Need?", "Tell us what you have noticed and we can discuss the next step."),
};

export const areasDefaults = {
  ...metadata("Maryland Service Areas | KrasPro LLC", "Explore the Maryland communities served by KrasPro LLC for home remodeling and ask about your address."),
  title: "Home Remodeling Service Areas in Maryland",
  introduction: "Serving {count} Maryland communities from our base in {location}.",
  listTitle: "Explore services by community",
  listDescription: "Find your town, then choose the project you have in mind.",
  communitiesTitle: "Communities We Serve",
  coverageNote: "Contact us to confirm whether we serve your address.",
  limitsTitle: "Service Area Limitations",
  limits: "We work in Maryland only. We do not work in Washington DC or Virginia, regardless of drive time.",
  faqTitle: "Service Area Questions",
  faqs: [
    { question: "Do you cover my town if it is not on the list?", answer: "Contact us with your address and we will confirm whether we can serve your location in Maryland." },
    { question: "Do you work in Washington DC?", answer: "No. We work in Maryland only, not Washington DC or Virginia." },
    { question: "Why does the county matter for my project?", answer: "Permit rules and other requirements vary by jurisdiction. Your county or city determines which local offices and approvals may apply." },
    { question: "How soon can you start in my area?", answer: "Timing depends on the project, scheduling and any required approvals. Contact us with your address and project details to discuss availability." },
  ],
  cta: cta("Not Sure If We Reach You?", `Give us the address and we will tell you straight. No obligation.${site.trust.noCommissionSales ? " No commission." : ""}`),
};

export function serviceDefaults(service: Service) {
  const { slug, heroImage, introTitle, subServices, benefitsTitle, ...copy } = service;
  return {
    ...copy,
    heroImage: image(heroImage),
    shareImage: { src: "", alt: "" },
    introTitle: introTitle ?? "",
    subServices: subServices ?? [],
    benefitsTitle: benefitsTitle ?? "Benefits",
    processTitle: "How the Work Goes",
    faqTitle: "Frequently Asked Questions",
    gallery: gallery(slug),
    cta: cta("Get a Free Quote", "Tell us about your home and what you want to change."),
  };
}

export function cityDefaults(location: Location) {
  const title = `Home Remodeling in ${location.name}, MD`;
  return {
    ...metadata(`${title} | KrasPro LLC`, location.introduction),
    title,
    introduction: location.introduction,
    heroImage: image(deckCover),
    planningTitle: location.planningTitle,
    planningText: location.planningText,
    listTitle: `What can we help you change in ${location.name}?`,
    listDescription: "Explore a service for a closer look at the options, the work involved and what to include in your inquiry.",
    faqTitle: `${location.name} project questions`,
    faqs: [
      { question: `How do I start a project in ${location.name}?`, answer: "Choose the service closest to your project, then tell us your town, timing and what you want to change." },
      { question: "Can I ask about more than one service?", answer: "Yes. Describe the changes you have in mind together so the scope can account for related work and priorities." },
      { question: "Are these photos all from this town?", answer: "The photographs show examples of KrasPro work. They are not assigned to a town unless the project location has been confirmed." },
    ],
    cta: cta(`Tell us about your ${location.name} home`, "Share your priorities and a few details. We will use them to discuss the next step."),
  };
}

export function geoServiceDefaults(entry: ServiceLocation, location: ServiceLocationArea, service: Service) {
  const heroImage = image(service.heroImage);
  const isBathroom = entry.serviceSlug === "bathroom-remodeling";
  const photos = gallery(service.slug);
  if (isBathroom) {
    heroImage.src = "/images/projects/kraspro/shower-tiling.jpg";
    heroImage.alt = `Shower tile installation detail for Bathroom Remodeling in ${location.name}, MD`;
  }
  if (entry.serviceSlug === "power-washing") {
    heroImage.src = "/images/projects/siding.jpg";
    heroImage.alt = `Olive siding and cream trim, example surfaces for ${service.navLabel} in ${location.name}, MD`;
  }
  if (entry.serviceSlug === "basement-remodeling") {
    heroImage.src = "/images/services/basement-remodeling.jpg";
    heroImage.alt = `Finished lower-level design inspiration for Basement Remodeling in ${location.name}, MD`;
  }
  if (entry.serviceSlug === "kitchen-remodeling") {
    heroImage.src = "/images/services/kitchen-remodeling.jpg";
    heroImage.alt = `Illustrative Kitchen Remodeling design for ${location.name}, MD, with shaker cabinets and an island`;
  }
  if (entry.serviceSlug === "christmas-light-installation") {
    heroImage.alt = `Warm white roofline and porch lights, a Christmas Light Installation example for ${location.name}, MD`;
  }
  const local = entry.localGuide;
  const guide = local ?? projectGuides[service.slug];
  if (local?.image) Object.assign(heroImage, image(local.image));
  return {
    ...metadata(entry.metaTitle ?? `${entry.title} | KrasPro LLC`, entry.metaDescription ?? entry.introduction),
    title: entry.title,
    introduction: entry.introduction,
    focusTitle: entry.focusTitle,
    paragraphs: entry.paragraphs,
    checklist: entry.checklist,
    heroImage,
    gallery: local ? [] : isBathroom ? photos.map(photo => ({ ...photo, alt: `${photo.alt}. Bathroom Remodeling reference for ${location.name}, MD.` })) : photos,
    faqTitle: `${service.navLabel} questions in ${location.name}`,
    faqs: entry.guide ? entry.faqs : [...entry.faqs, {
      question: `How do I ask about ${service.navLabel.toLowerCase()} in ${location.name}?`,
      answer: "Choose a service in the form below and tell us about your project, timing and town.",
    }],
    cta: entry.cta ?? cta(`Plan your ${service.navLabel.toLowerCase()} project`, `Tell us what you want to change at your ${location.name} property. Start with your ZIP code and the existing conditions.`),
    ...(local && { localHomes: local.homes, localNotes: local.notes.map(note => ({ ...note, sourceUrl: note.sourceUrl ?? "" })) }),
    ...(entry.guide && {
      examples: entry.guide.examples,
      ...(guide && { processTitle: guide.processTitle, process: guide.steps.map(step => ({ ...step })) }),
    }),
  };
}

export const standardPages = [
  ["/", ru.standard[0], homeDefaults],
  ["/about", ru.standard[1], aboutDefaults],
  ["/contact", ru.standard[2], contactDefaults],
  ["/financing", ru.standard[3], financingDefaults],
  ["/reviews", ru.standard[4], reviewsDefaults],
  ["/privacy", ru.standard[5], privacyDefaults],
  ["/services", ru.standard[6], servicesDefaults],
  ["/service-areas", ru.standard[7], areasDefaults],
] as const;

export const servicePages = services.map(service => ({
  path: `/services/${service.slug}`, title: service.navLabel, defaults: serviceDefaults(service),
}));

const geo = getGeoRoutes();

export function cityHubDefaults(city: CityHub) {
  const title = `Home Remodeling in ${city.name}, MD`;
  return {
    ...metadata(`${title} | KrasPro LLC`, city.metaDescription),
    title,
    introduction: city.lead.text,
    housingText: city.housingProfile.text,
    permitText: city.countyPermitAuthority.text,
    historicText: city.historicNote?.text ?? "",
    addressText: city.addressAmbiguityNote?.text ?? "",
    neighborhoods: city.neighborhoods,
    hubIssues: city.localIssues.map(({ title, text }, index) => ({ title, text, reviewId: String(index) })),
    faqTitle: `${city.name} remodeling questions`,
    hubFaqs: city.faq.map(({ q, a }, index) => ({ question: q, answer: a, reviewId: String(index) })),
    cta: cta(`Tell us about your ${city.name} home`, "Share the changes you want to make and what prompted the project."),
  };
}

export function pageDocumentId(path: string) {
  return (findCityHub(path) ? "hub:" : "page:") + path;
}

export const cityPages = [
  ...geo.flatMap(route => route.kind === "location" && !findCityHub(route.path)
    ? [{ path: route.path, title: route.location.name, defaults: cityDefaults(route.location) }]
    : []),
  ...cityHubs.map(city => ({ path: locationPath(city), title: city.name, defaults: cityHubDefaults(city) })),
];
export const geoServicePages = geo.flatMap(route => {
  if (route.kind !== "service") return [];
  const { path, entry, location, service } = route;
  return [{ path, title: entry.title, defaults: geoServiceDefaults(entry, location, service) }];
});
