import { homeFaqs, homeFeaturedServices, homeFinancing, homeHero, homeHeroMobile, homeHeroMobilePhoto, homeProcess, valueProps } from "@/data/home";
import { locationPath, type Location } from "@/data/locations";
import { cityHubs, findCityHub, type CityHub } from "@/data/geo";
import { deckCover, projects, servicePhotos, type Photo } from "@/data/projects";
import { projectFaqsForCity } from "@/data/city-project-faqs";
import { editorialSteps } from "@/data/service-city-process";
import { projectGuides } from "@/data/geo-guide-defaults";
import { ru } from "./strings.ru";
import type { HomeCredentialIcon } from "./fields";
import { reviews } from "@/data/reviews";
import { getGeoRoutes, type ServiceLocation, type ServiceLocationArea } from "@/data/service-locations";
import { services, type Service } from "@/data/services";
import { isConfirmed, site, serviceAreasCopy } from "@/data/site";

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
    financingLabel: "Financing options",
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
    title: serviceAreasCopy.heading,
    description: serviceAreasCopy.subheading,
    mapTitle: String(serviceAreasCopy.mapTitle),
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
  ...metadata("About KrasPro LLC | Reisterstown Remodeling Contractor", "Meet KrasPro LLC, a home remodeling and restoration contractor based in Reisterstown, Maryland. See how a site visit becomes a written scope of work."),
  title: "About KrasPro LLC",
  introduction: "KrasPro LLC is a home remodeling and restoration contractor based in {location}. We work on decks, exterior woodwork, windows and doors, as well as kitchens, bathrooms and basements.",
  approach: "A visit starts with the condition of your home and what you want it to do. We look at the work area, talk through what you can keep and explain the options before preparing a written scope.",
  story: isConfirmed(site.story) ? site.story : "",
  image: { src: "/images/projects/siding.jpg", alt: "Two-story home with olive siding and cream trim" },
  caption: "Siding installation from the KrasPro work gallery.",
  processTitle: "From First Contact to a Quote",
  process: homeProcess.slice(0, 3),
  quoteTitle: "What Is in Your Written Quote?",
  quoteDescription: "Use the written scope to check the work being priced, the materials discussed and the assumptions that affect the price. If two quotes differ, compare what is included for preparation, removal, repairs and cleanup.",
  commitments: valueProps.filter(item => item.key === "noCommissionSales" || item.key === "cleanJobSites").map(item => item.description),
  areasTitle: "Where We Work",
  areasDescription: "{company} serves homeowners in Maryland. Share your ZIP code so we can confirm whether we cover your address.",
  faqTitle: "Working with KrasPro",
  faqs: [
    { question: "Where is KrasPro based?", answer: "KrasPro is based in Reisterstown, Maryland, and serves homeowners in the Maryland communities listed on our Service Areas page. Share your address to confirm coverage." },
    { question: "Can I ask about repairing part of a deck or window?", answer: "Yes. Share an overview and close-up photos of the area. A visit can help determine which components may be kept and which repairs or replacements to price." },
    { question: "What happens if the work uncovers another issue?", answer: "Ask at the visit how changes will be handled. If additional work becomes necessary, confirm the revised scope and pricing in writing before agreeing to it." },
  ],
  cta: cta("Tell Us About Your Home", "Share what needs attention and what you would like to change."),
};

export const contactDefaults = {
  ...metadata("Contact KrasPro LLC | Schedule a Maryland Project Visit", "Call KrasPro LLC or send your Maryland home remodeling project details. Find out what to include and what to expect after you request a visit."),
  title: "Contact KrasPro LLC",
  introduction: "Tell us what you want to repair, restore or remodel. Send your project details to start a conversation about a visit and the scope of work.",
  contactsTitle: "Phone and service area",
  nextTitle: "What happens after you reach out?",
  nextDescription: "We review the work you describe and get in touch to confirm the location, ask about the existing conditions and discuss a visit. If there are several priorities, tell us which one matters most.",
  preparationTitle: "What to include in your message",
  preparation: ["Your town or ZIP code and the service you need.", "What you want to change and what you want to keep.", "Any scheduling needs, site access limits or visible issues."],
  coverageLink: { label: "See the Maryland communities we serve", href: "/service-areas" },
  faqTitle: "Questions before you get in touch",
  faqs: [
    { question: "Can I call to discuss my project?", answer: "Yes. Use the phone number on this page or send your details using the form." },
    { question: "Can I send an inquiry if I am still deciding on materials?", answer: "Yes. Describe the existing area and how you want it to work. Materials and options can be discussed once the scope is clearer." },
    { question: "Can I ask about multiple projects in one request?", answer: "Yes. List each area and put your highest priority first. Choose the closest service in the form." },
  ],
};

export const financingDefaults = {
  ...metadata("Home Improvement Financing in Maryland | KrasPro LLC", "Ask about financing for a KrasPro home project. Learn when to discuss available options and what to compare in a lender’s written offer."),
  title: "Financing Your Home Improvement Project",
  introduction: "Start with a clear project scope and a written quote. If you want to spread out the cost, ask what financing may be available for your project before you agree to start.",
  disclosure: "Availability and terms depend on the lender and are subject to credit approval. Review the lender’s written offer before you commit.",
  comparisonTitle: "Review the full cost before you decide",
  comparison: ["Check the amount financed against the written project quote.", "Compare the annual percentage rate (APR), fees, payment schedule and total of payments.", "If a promotion applies, check when it ends and what rate or charges may apply afterward.", "Ask how project changes would affect the amount you need and how payments are handled."],
  processTitle: "How to discuss financing",
  process: [
    { title: "Plan the work", description: "Describe the project and schedule a visit. Review the written scope so you know what you are pricing." },
    { title: "Ask what is available", description: "Ask which options apply to the scope and what information the lender will request." },
    { title: "Compare and decide", description: "Read the lender’s written terms and ask about fees, deadlines and the total cost before accepting an offer." },
  ],
  faqTitle: "Financing Questions",
  faqs: [
    { question: "Can I ask about financing before the visit?", answer: "Yes. Mention financing when you request a visit. We can discuss availability once we know the service and the scope you have in mind." },
    { question: "Does requesting a visit start a credit application?", answer: "The project contact form requests a visit. Any credit application is a separate step through the lender." },
    { question: "What should I review in a promotional offer?", answer: "Confirm the promotional period, any fees and payments due during it, and the interest or other charges that can apply when it ends." },
    { question: "Can I get a quote and decide how to pay later?", answer: "Yes. Review the proposed work and written quote first, then discuss payment options before approving the project." },
  ],
  cta: cta("Talk About Your Project", "Contact us to discuss your project and financing availability."),
};

export const reviewsDefaults = {
  ...metadata("Homeowner Reviews | KrasPro LLC", "Read homeowner feedback about KrasPro LLC home remodeling and restoration services."),
  title: "Homeowner Reviews",
  reviewBlockEnabled: true,
  reviewBlockTitle: "Homeowner Reviews",
  reviewBlockLinkLabel: "See all reviews on Google",
  reviewBlockAutoplay: true,
  emptyText: "Reviews coming soon. Have we worked on your home? Share your experience.",
  reviews,
};

export const legacyPrivacyParagraphs = [
  "This policy is being prepared and requires owner review before launch.",
  "When you contact us, you provide information about yourself and your project. Contact us with questions about how your information is handled.",
];

export const privacyDefaults = {
  ...metadata("Privacy Policy | KrasPro LLC", "Learn what KrasPro LLC collects when you use our website or request a visit, how inquiries are handled, and how to contact us about privacy."),
  title: "Privacy Policy",
  policyUpdated: "December 20, 2026",
  paragraphs: ["KrasPro LLC provides home remodeling and restoration services in Maryland. This policy explains how we handle information when you browse our website, request a visit, or contact us about a project."],
  policySections: [
    {
      "title": "Information you provide",
      "description": "When you request a visit or ask about a project through this site, we ask for your name, phone number, email address, the service you’re interested in, and a description of the project. The request can also include the page where the form was opened. If you contact us directly, we receive what you choose to share in the conversation. Please don’t include Social Security numbers, payment card details, passwords, or other sensitive information in a website message."
    },
    {
      "title": "How we use it",
      "description": "We use inquiry information to respond to you, understand the work you’re asking about, arrange a visit, and follow up on your inquiry or estimate. Sending an inquiry is not a request to sign up for marketing messages."
    },
    {
      "title": "Website operation and security",
      "description": "When your browser requests a page or file, the services that deliver it receive technical information such as the IP address needed to respond. Technical request information may be used to keep the site running, diagnose problems, or prevent abuse. For example, the inquiry form may use a value derived from an IP address to limit repeated submissions. The administrative sign-in uses a session cookie; visitors do not need an account to read the site or send an inquiry."
    },
    {
      "title": "Maps and other websites",
      "description": "When the service-area map loads, your browser requests map tiles from OpenStreetMap and supporting files from UNPKG. Those services receive technical request information, such as your IP address. Opening a link to Google Maps, Google reviews, or another external website takes you to a service with its own privacy practices."
    },
    {
      "title": "Who helps us handle information",
      "description": "Website hosting and email delivery providers help deliver pages and route project inquiries to KrasPro. An inquiry is delivered to our team by email. We may also disclose information when required by law or when reasonably necessary to investigate abuse, protect rights, or resolve a dispute."
    },
    {
      "title": "Financing and payments",
      "description": "The website inquiry form does not take payments or collect credit applications. If you choose to apply for financing, review the lender’s own privacy notice and submit credit or financial information through the lender’s application process, not through the KrasPro inquiry form."
    },
    {
      "title": "Retention and safeguards",
      "description": "How long information is kept depends on whether the inquiry is active, whether it becomes a project, and any recordkeeping or dispute-related obligations. Website request records and email records may have different retention periods. No website or email system can guarantee complete security."
    },
    {
      "title": "Privacy questions and requests",
      "description": "You can contact KrasPro to ask about the personal information you’ve provided and request access, a correction, or deletion where applicable. In your message, say it is a privacy request and give us a way to reply. We may need to verify that the request relates to your information before responding. We’ll handle requests in line with applicable law."
    },
    {
      "title": "Changes to this policy",
      "description": "If our website or data practices change, we may update this page. The last-updated date shows when the notice was revised."
    }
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

// Recognize only the retired stock text. Keep owner-written answers and process steps.
function originalCityFaqs(name: string) {
  return [
    { question: `How do I start a project in ${name}?`, answer: "Choose the service closest to your project, then tell us your town, timing and what you want to change." },
    { question: "Can I ask about more than one service?", answer: "Yes. Describe the changes you have in mind together so the scope can account for related work and priorities." },
    { question: "Are these photos all from this town?", answer: "The photographs show examples of KrasPro work. They are not assigned to a town unless the project location has been confirmed." },
  ];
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
    faqs: projectFaqsForCity(location.slug) ?? originalCityFaqs(location.name),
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
    faqs: entry.faqs,
    cta: entry.cta ?? cta(`Plan your ${service.navLabel.toLowerCase()} project`, `Tell us what you want to change at your ${location.name} property. Start with your ZIP code and the existing conditions.`),
    ...(local && { localHomes: local.homes, localNotes: local.notes.map(note => ({ ...note, sourceUrl: note.sourceUrl ?? "" })) }),
    ...(entry.guide && {
      examples: entry.guide.examples,
      ...(guide && { processTitle: guide.processTitle, process: editorialSteps(service.slug, location.slug) ?? guide.steps.map(step => ({ ...step })) }),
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
const geoByPath = new Map(geo.map(route => [route.path, route] as const));

/** Migrate only unchanged stock copy in stored snapshots; never write editorial changes to the database. */
export function applyEditorialDefaults<T extends object>(path: string, content: T, defaults: T): T {
  const route = geoByPath.get(path);
  if (!route) return content;
  type Copy = { faqs?: { question: string; answer: string }[]; process?: { title: string; description: string }[] };
  const existing: Copy = content;
  const fresh: Copy = defaults;
  if (route.kind === "location") {
    const old = originalCityFaqs(route.location.name);
    if (fresh.faqs && existing.faqs?.length === old.length &&
      existing.faqs.every((item, i) => item?.question === old[i].question && item.answer === old[i].answer)) {
      return { ...content, faqs: fresh.faqs };
    }
    return content;
  }
  let result = content;
  if (!route.entry.guide && Array.isArray(existing.faqs)) {
    const retired = `How do I ask about ${route.service.navLabel.toLowerCase()} in ${route.location.name}?`;
    const filtered = existing.faqs.filter(item => item?.question !== retired ||
      item.answer !== "Choose a service in the form below and tell us about your project, timing and town.");
    if (filtered.length !== existing.faqs.length) result = { ...result, faqs: filtered };
  }
  const old = projectGuides[route.service.slug]?.steps;
  if (old && fresh.process && existing.process && ["power-washing", "christmas-light-installation"].includes(route.service.slug)) {
    let changed = false;
    const steps = existing.process.map(step => {
      const index = old.findIndex(item => item.title === step?.title && item.description === step.description);
      const replacement = fresh.process?.[index];
      if (!replacement) return step;
      changed = true;
      return replacement;
    });
    if (changed) result = { ...result, process: steps };
  }
  return result;
}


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
