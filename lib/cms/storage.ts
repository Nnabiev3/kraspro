import "server-only";
import { cache } from "react";
import { homeFinancing, updateHomeFinancingFaq } from "@/data/home";
import { usesMysql } from "../storage/storageDriver";

type Row = { content: string; previous_content: string | null; revision: number };

export function storageReady() {
  return usesMysql();
}

export const readDocument = cache(async (id: string) => {
  if (!storageReady()) return null;
  const { mysqlReadDocument } = await import("../storage/mysqlDocuments");
  return mysqlReadDocument(id);
});

export function documentContent<T extends object>(row: Pick<Row, "content"> | null, defaults: T): T {
  if (!row) return defaults;
  const saved = JSON.parse(row.content) as Partial<T>;
  const content = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof T)[]) {
    if (Object.hasOwn(saved, key)) content[key] = saved[key] as T[keyof T];
  }
  if ("homeCredentials" in defaults && "homeCredentials" in saved && "homeCredentials" in content) {
    const credentials = Object.assign({}, defaults.homeCredentials, saved.homeCredentials) as { financingLabel?: string };
    if (credentials.financingLabel === "0% financing") credentials.financingLabel = "Financing options";
    content.homeCredentials = credentials;
  }
  if ("homeBadges" in defaults && Array.isArray(defaults.homeBadges) && "homeBadges" in content && Array.isArray(content.homeBadges)) {
    const epa = defaults.homeBadges.find(badge => badge.mobileEpaBadge);
    content.homeBadges = content.homeBadges.map(badge => ({
      ...badge,
      mobileEpaBadge: badge.mobileEpaBadge ?? Boolean(epa && (badge.src === epa.src || badge.alt === epa.alt)),
    }));
  }
  if ("neighborhoods" in defaults && "neighborhoods" in content
      && Array.isArray(defaults.neighborhoods) && Array.isArray(content.neighborhoods)) {
    const currentNeighborhoods = defaults.neighborhoods;
    content.neighborhoods = content.neighborhoods.map(note => {
      if (!note || typeof note !== "object") return note;
      const previousDefaults: Record<string, [string, string]> = {
        "Rodgers Forge": ["This early twentieth-century neighborhood was developed with groups of brick rowhouses.", "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=1610"],
        "Summit Park": ["The subdivision is predominantly detached housing, including bungalows and American Foursquares.", "https://apps.mht.maryland.gov/NR/NRDetail.aspx?COUNTY=Baltimore+County&FROM=NRHDCountyList.aspx&NRID=1510&mapLocation=nrb1510.jpg&propertyName=Central+Catonsville+and+Summit+Park+Historic+District"],
        "Sudbrook Park": ["Maryland Historical Trust documents Shingle Style houses and recurring gambrel roofs in the historic district.", "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=183"],
      };
      const previous = Object.hasOwn(previousDefaults, note.name) ? previousDefaults[note.name] : undefined;
      if (!previous || note.oneLineNote !== previous[0] || note.sourceUrl !== previous[1]) return note;
      return currentNeighborhoods.find(item => item.name === note.name) ?? note;
    });
  }
  if ("homeFinancing" in content && "faqs" in content && Array.isArray(content.faqs)) {
    const financing = content.homeFinancing;
    const updatedFinancing = financing && typeof financing === "object" && "title" in financing && financing.title === "0% Financing Available"
      ? { ...financing, title: homeFinancing.title } : financing;
    return { ...content, homeFinancing: updatedFinancing, faqs: updateHomeFinancingFaq(content.faqs) };
  }
  return content;
}

export const contentDocument = cache(async <T extends object>(id: string, defaults: T): Promise<Row> => {
  if (!storageReady()) return { content: JSON.stringify(defaults), previous_content: null, revision: 0 };
  const row = await readDocument(id);
  if (row) {
    const values = JSON.parse(row.content) as object;
    if (Object.keys(defaults).every(key => Object.hasOwn(values, key))) return row;
  }
  const { mysqlSeedDocument } = await import("../storage/mysqlDocuments");
  return mysqlSeedDocument(id, (current, old) => {
    if (!current) {
      const previousCta: unknown = old && JSON.parse(old.content)?.cta;
      return previousCta ? { ...defaults, cta: previousCta } : defaults;
    }
    const values = JSON.parse(current.content) as object;
    return Object.keys(defaults).every(key => Object.hasOwn(values, key)) ? null : { ...defaults, ...values };
  });
});

export async function loadContent<T extends object>(id: string, defaults: T): Promise<T> {
  if (!storageReady()) return defaults;
  return documentContent(await contentDocument(id, defaults), defaults);
}

export function mediaIds(content: string) {
  return [...new Set(Array.from(content.matchAll(/\/media\/([0-9a-f]{32})(?![0-9a-f])/g), match => match[1]))];
}

export async function publishDocument(id: string, value: object, revision: number, defaults: object) {
  if (!storageReady()) return false;
  const content = JSON.stringify(value);
  const { mysqlPublishDocument } = await import("../storage/mysqlDocuments");
  return mysqlPublishDocument(id, content, revision, defaults, mediaIds(content));
}

export async function restoreDocument(id: string, revision: number) {
  if (!storageReady()) return null;
  const { mysqlRestoreDocument } = await import("../storage/mysqlDocuments");
  return mysqlRestoreDocument(id, revision, mediaIds);
}
