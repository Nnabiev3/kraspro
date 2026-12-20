import { additionalLabels, fieldLabels } from "./strings.ru";

export type FieldValue = string | number | boolean | FieldValue[] | { [key: string]: FieldValue };
export type Fields = Record<string, FieldValue>;

export const homeCredentialIconNames = ["calendar", "clock", "shield-check"] as const;
export type HomeCredentialIcon = typeof homeCredentialIconNames[number];
export const homeCredentialIconFields = new Set(["sinceIcon", "insuranceIcon"]);

export function labelFor(key: string, parent?: string) {
  if (key === "name" && parent === "reviews") return fieldLabels.author;
  if (key === "name" && parent === "neighborhoods") return additionalLabels.neighborhoodName;
  return additionalLabels[key] || fieldLabels[key] || key;
}

export const longFields = new Set([
  "description", "introduction", "approach", "story", "quoteDescription", "areasDescription", "nextDescription", "coverageNote",
  "limits", "disclosure", "emptyText", "metaDescription", "heroSubhead", "planningText", "listDescription", "answer", "text", "paragraphs", "intro", "commitments",
]);

export const optionalFields = new Set([
  "brand", "mobileQuote", "phone", "email", "streetAddress", "postalCode", "hours", "responseTime", "sourceUrl", "historicText", "addressText", "logoAlt", "licenseNumber",
  "epaCertification", "reviewUrl", "googleRating", "googleProfileUrl", "story", "introTitle", "alt", "reviewId", "homeHeroMobileImage",
]);

export const optionalLinkGroups = new Set(["quote", "privacy", "allServices"]);

export function itemTemplate(key: string): FieldValue {
  switch (key) {
    case "navigation": case "serviceLinks": case "companyLinks": return { label: "", href: "/" };
    case "featured": return { slug: "", description: "" };
    case "faqs": return { question: "", answer: "" };
    case "hubFaqs": return { question: "", answer: "", reviewId: "" };
    case "process": case "examples": case "benefits": case "subServices": case "cards": case "policySections": return { title: "", description: "" };
    case "homeBadges": return { src: "", alt: "", mobileEpaBadge: false };
    case "weatherCards": return { title: "", description: "", link: { label: "", href: "/" } };
    case "localNotes": return { title: "", description: "", sourceUrl: "" };
    case "neighborhoods": return { name: "", oneLineNote: "", sourceUrl: "" };
    case "hubIssues": return { title: "", text: "", reviewId: "" };
    case "gallery": return { title: "", src: "", alt: "" };
    case "reviews": return { name: "", date: "", service: "", rating: 5, text: "" };
    default: return "";
  }
}

export function safeWebUrl(value: string) {
  if (!/^https?:\/\/[^\s\\]+$/i.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function isGoogleRating(value: string) {
  return /^(?:[1-4](?:\.\d)?|5(?:\.0)?)$/.test(value);
}

export function safeLocalPath(value: string) {
  return /^\/(?![\/\\])[^\\\s]*$/.test(value);
}

export function isImageSource(value: string) {
  return (safeLocalPath(value) && value !== "/") || safeWebUrl(value);
}
