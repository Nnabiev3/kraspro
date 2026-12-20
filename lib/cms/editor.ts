import "server-only";
import { z } from "zod";
import { services } from "@/data/services";
import { cityPages, geoServicePages, pageDocumentId, servicePages, standardPages } from "./pages";
import { footerDefaults, generalDefaults, headerDefaults } from "./settings";
import { homeCredentialIconFields, homeCredentialIconNames, labelFor, itemTemplate, safeLocalPath, safeWebUrl, isGoogleRating, isImageSource, optionalFields, optionalLinkGroups, type FieldValue, type Fields } from "./fields";
import { ru } from "./strings.ru";
import { contentDocument, documentContent } from "./storage";

export type Section = "general" | "header" | "footer" | "pages";

type PageDefinition = { path: string; title: string; defaults: Fields };

export const pageGroups: { title: string; pages: PageDefinition[] }[] = [
  { title: ru.groups[0], pages: standardPages.map(([path, title, defaults]) => ({ path, title, defaults })) },
  { title: ru.groups[1], pages: servicePages },
  { title: ru.groups[2], pages: cityPages },
  { title: ru.groups[3], pages: geoServicePages },
];

export const settings = {
  general: { title: ru.general, defaults: generalDefaults },
  header: { title: ru.header, defaults: headerDefaults },
  footer: { title: ru.footer, defaults: footerDefaults },
};

export const serviceOptions = services.map(({ slug, navLabel }) => ({ value: slug, label: navLabel }));
const serviceSlugs = new Set(serviceOptions.map(option => option.value));

export function getDefinition(id: string) {
  if (id === "header" || id === "footer" || id === "general") return settings[id];
  if (!id.startsWith("page:")) return undefined;
  return pageGroups.flatMap(group => group.pages).find(page => "page:" + page.path === id);
}

export function storageDocumentId(id: string) {
  return id.startsWith("page:") ? pageDocumentId(id.slice(5)) : id;
}

export async function getEditorDocument(id: string, defaults: Fields) {
  const row = await contentDocument(storageDocumentId(id), defaults);
  return { revision: row.revision, values: documentContent(row, defaults), hasPrevious: Boolean(row.previous_content) };
}

function fieldSchema(key: string, value: FieldValue, parent?: string): z.ZodTypeAny {
  if (Array.isArray(value)) return z.array(fieldSchema(key, itemTemplate(key), parent)).max(40, ru.validation.list);
  if (typeof value === "object") return z.object(Object.fromEntries(
    Object.entries(value).map(([name, entry]) => [name, fieldSchema(name, entry, key)]),
  )).superRefine((entry, context) => {
    if (typeof entry.src === "string" && entry.src.startsWith("/media/") && !entry.alt) {
      context.addIssue({ code: "custom", path: ["alt"], message: ru.altHint });
    }
    if (typeof entry.logo === "string" && entry.logo.startsWith("/media/") && !entry.logoAlt) {
      context.addIssue({ code: "custom", path: ["logoAlt"], message: ru.altHint });
    }
  });
  if (typeof value === "number") return z.number().int().min(1).max(5);
  if (typeof value === "boolean") return z.boolean();
  if (homeCredentialIconFields.has(key)) return z.enum(homeCredentialIconNames);
  const optional = optionalFields.has(key) || key === "src" && parent === "shareImage" || (key === "description" && parent === undefined) ||
    (key === "service" && parent === "reviews") ||
    (key === "label" && optionalLinkGroups.has(parent ?? ""));
  const text = z.string().trim().min(optional ? 0 : 1, ru.validation.required).max(8000, ru.validation.limit);
  const validate = (check: (value: string) => boolean, message: string) =>
    text.refine(input => (optional && !input) || check(input), message);
  if (key === "logo" || key === "src" || key === "homeHeroMobileImage") return validate(isImageSource, ru.validation.image);
  if (key === "sameAs" || key === "reviewUrl" || key === "googleProfileUrl" || key === "sourceUrl") return validate(safeWebUrl, ru.validation.url);
  if (key === "googleRating") return validate(isGoogleRating, ru.validation.googleRating);
  if (key === "href" || key === "brandHref") return validate(
    input => safeLocalPath(input) || safeWebUrl(input) || /^#[\w-]+$/.test(input) || /^(tel|mailto):[^\s\\]+$/.test(input),
    ru.validation.link,
  );
  if (key === "phone") return validate(input => /^\+?[\d ()-]{7,30}$/.test(input) && input.replace(/\D/g, "").length >= 7, ru.validation.phone);
  if (key === "email") return validate(input => z.string().email().safeParse(input).success, ru.validation.email);
  if (key === "service" || key === "slug" || key === "related") return validate(input => serviceSlugs.has(input), ru.validation.service);
  if (key === "date") return validate(input => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(input)) return false;
    const date = new Date(input + "T00:00:00Z");
    return Number.isFinite(date.getTime()) && date.toISOString().startsWith(input);
  }, ru.validation.date);
  return text;
}

export function validateDocument(id: string, value: unknown) {
  const definition = getDefinition(id);
  if (!definition) return { error: ru.invalidPage } as const;
  const parsed = fieldSchema("", definition.defaults).safeParse(value);
  if (parsed.success) return { value: parsed.data as Fields } as const;
  const issue = parsed.error.issues[0];
  const path = issue.path.map((key, index) => typeof key === "number" ? String(key + 1) : labelFor(String(key), String(issue.path[index - 2] ?? ""))).join(" / ");
  return { error: path ? path + ". " + issue.message : ru.validation.review, field: issue.path.map(String).join(".") } as const;
}
