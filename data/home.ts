import { site } from "./site";
import { services } from "./services";

export const homeFeaturedServices = [
  { slug: "deck-building", description: "Compare repair, resurfacing, replacement and new deck construction." },
  { slug: "window-door-renewal", description: "Find a repair or replacement option for windows and exterior doors that fits the opening." },
  { slug: "exterior-painting-carpentry", description: "Plan exterior painting and repairs to damaged trim or woodwork in the same scope." },
].flatMap(({ slug, description }) => {
  const service = services.find(item => item.slug === slug);
  return service ? [{ ...service, description }] : [];
});

export const homeFinancing = {
  title: "Ask About Project Financing",
  steps: ["Ask us about financing", "Apply with the lender", "Schedule the work"],
  disclosure: "Subject to credit approval. Terms apply.",
  linkLabel: "Explore Financing",
};

const financingQuestion = "Do you offer financing?";
const priorFinancingAnswer = "Contact us to discuss financing availability. Financing is subject to credit approval.";
const legacyPromotionalAnswer = "Yes, 0% financing is available. Ask us about financing, apply with the lender, and schedule the work. Subject to credit approval. Terms apply.";
const financingAnswer = "Ask us which financing options may be available for your project. The project request is not a credit application; any application is separate and goes through the lender. Availability and terms are subject to credit approval.";

/** Refreshes the previous default while preserving edits made by the owner. */
export function updateHomeFinancingFaq<T>(faqs: T[]): T[] {
  return faqs.map(faq =>
    faq && typeof faq === "object" && "question" in faq && "answer" in faq &&
    faq.question === financingQuestion && (faq.answer === priorFinancingAnswer || faq.answer === legacyPromotionalAnswer)
      ? { ...faq, answer: financingAnswer }
      : faq,
  );
}

export const homeFaqs = [
 {question:"Are you licensed and insured in Maryland?",answer:[site.trust.licensed && "We are licensed in Maryland.",site.trust.insured && "We are insured."].filter(Boolean).join(" ") || "Contact us to discuss our credentials."},
 {question:"Do your salespeople work on commission?",answer:site.trust.noCommissionSales ? "Our salespeople do not work on commission." : "Contact us to ask about our sales process."},
 {question:"How does your quote process work?",answer:["Tell us about your project.",site.trust.photoEvidence && "We document the condition with photos.",site.trust.itemizedQuotes && "You receive an itemized written quote."].filter(Boolean).join(" ")},
 {question:"Which areas do you serve?",answer:`We serve ${site.serviceAreas.length} communities in Maryland. See the Service Areas page for the full list, or contact us to confirm your address.`},
 {question:financingQuestion,answer:financingAnswer},
 {question:"How soon can you start my project?",answer:"Timing depends on the project, scheduling and any required approvals. Contact us to discuss availability."}
];
export const homeHero = {
  eyebrow: "Based in Reisterstown, Baltimore County",
  title: "Home Remodeling in Reisterstown, MD",
  description: [
    "KrasPro handles decks, windows and doors, exterior painting and carpentry, and interior remodeling for Maryland homeowners.",
    site.trust.photoEvidence && site.trust.itemizedQuotes
      ? "See what needs work and what the written quote includes before you decide."
      : site.trust.photoEvidence && "See what needs work before you decide.",
  ].filter(Boolean).join(" "),
  image: {
    src: "/images/maryland-house-deck-hero.webp",
    alt: "Illustration of a suburban house with white trim and a wooden deck with black railings.",
  },
};

export const homeHeroMobile = {
  mobileDescription: "Decks, windows, doors, painting and carpentry for Maryland homeowners.",
  mobileWorkLabel: "See our work",
  mobileServicesLabel: "Explore services",
};

export const homeHeroMobilePhoto = {
  src: "/images/hero-home-mobile.webp",
  avif: "/images/hero-home-mobile.avif",
  width: 860,
  height: 1528,
};

export const homeProcess = [
  { title: "Tell us about your project", description: "Share what needs attention and what you want to change." },
  {
    title: "We inspect the area",
    description: site.trust.photoEvidence
      ? "We document what we find with photos and walk you through it before preparing your quote."
      : "We walk you through what we find so you can decide what to do next.",
  },
  {
    title: site.trust.itemizedQuotes ? "You get an itemized written quote" : "You get a written quote",
    description: "Review the scope and ask questions before you decide.",
  },
  {
    title: site.trust.cleanJobSites ? "We do the work and clean up" : "We do the work",
    description: "We walk through the completed work with you.",
  },
];

export const valueProps = ([
  { key: "photoEvidence", title: "Photo Evidence First", description: "See what needs work and why before you decide what work to include." },
  { key: "itemizedQuotes", title: "Itemized, Written Quotes", description: "See what is included in each part of the proposed job." },
  { key: "noCommissionSales", title: "No Commission, No Pressure", description: "Take time to ask questions and decide what makes sense for your home." },
  { key: "cleanJobSites", title: "Clean Job Sites", description: "We plan how to protect your property and tidy the work area when we finish." },
] as const).filter(({ key }) => site.trust[key]);
