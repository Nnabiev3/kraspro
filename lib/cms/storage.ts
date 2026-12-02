import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { cache } from "react";

type Parameter = string | number | null;
type Statement = {
  bind(...values: Parameter[]): Statement;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<{ results: T[] }>;
  run(): Promise<{ meta: { changes: number } }>;
};

type MediaObject = { body: ReadableStream<Uint8Array>; httpEtag: string; size: number };
type Bucket = {
  get(key: string): Promise<MediaObject | null>;
  put(key: string, value: ArrayBuffer): Promise<unknown>;
  delete(key: string): Promise<void>;
};
type Images = {
  input(body: ReadableStream<Uint8Array>): {
    transform(options: { width: number; height: number; fit: "scale-down" }): {
      output(options: { format: "image/webp"; quality: number }): Promise<{ response(): Response }>;
    };
  };
};
type WorkerEnv = {
  KRASPRO_CONTENT?: { prepare(query: string): Statement };
  KRASPRO_ADMIN_PASSWORD?: string;
  KRASPRO_MEDIA?: Bucket;
  KRASPRO_IMAGES?: Images;
};
type Row = { content: string; previous_content: string | null; revision: number };

export function workerEnv(): WorkerEnv | undefined {
  try {
    return getCloudflareContext().env as unknown as WorkerEnv;
  } catch (error) {
    if (error instanceof Error && error.message.includes("getCloudflareContext")) return undefined;
    throw error;
  }
}

export function database() {
  const db = workerEnv()?.KRASPRO_CONTENT;
  if (!db) throw new Error("Missing KRASPRO_CONTENT");
  return db;
}

export function storageReady() {
  return Boolean(workerEnv()?.KRASPRO_CONTENT);
}

export const readDocument = cache(async (id: string) => queryDocument(id));

function queryDocument(id: string) {
  return database()
    .prepare("SELECT content, previous_content, revision FROM cms_documents WHERE id = ?").bind(id).first<Row>();
}

export function documentContent<T extends object>(row: Pick<Row, "content"> | null, defaults: T): T {
  if (!row) return defaults;
  const saved = JSON.parse(row.content) as Partial<T>;
  const content = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof T)[]) {
    if (Object.hasOwn(saved, key)) content[key] = saved[key] as T[keyof T];
  }
  return content;
}

export const contentDocument = cache(async <T extends object>(id: string, defaults: T): Promise<Row> => {
  let row = await readDocument(id);
  const db = database();
  for (let attempt = 0; attempt < 3; attempt++) {
    if (!row) {
      const old = id.startsWith("hub:") ? await readDocument("page:" + id.slice(4)) : null;
      const previousCta: unknown = old && JSON.parse(old.content)?.cta;
      const values = previousCta ? { ...defaults, cta: previousCta } : defaults;
      const inserted = await db.prepare(`INSERT INTO cms_documents (id, content, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(id) DO NOTHING RETURNING content, previous_content, revision`).bind(id, JSON.stringify(values)).first<Row>();
      if (inserted) return inserted;
    } else {
      const values = JSON.parse(row.content) as object;
      if (Object.keys(defaults).every(key => Object.hasOwn(values, key))) return row;
      const updated = await db.prepare(`UPDATE cms_documents SET content = ?, revision = revision + 1,
        updated_at = CURRENT_TIMESTAMP WHERE id = ? AND revision = ?
        RETURNING content, previous_content, revision`).bind(JSON.stringify({ ...defaults, ...values }), id, row.revision).first<Row>();
      if (updated) return updated;
    }
    row = await queryDocument(id);
  }
  throw new Error("CMS seed changed concurrently");
});

export async function loadContent<T extends object>(id: string, defaults: T): Promise<T> {
  if (!storageReady()) return defaults;
  return documentContent(await contentDocument(id, defaults), defaults);
}

const mediaReady = "NOT EXISTS (SELECT 1 FROM json_each(?) AS ref WHERE NOT EXISTS (SELECT 1 FROM cms_media WHERE id = ref.value AND deleting = 0))";

export function mediaIds(content: string): string {
  return JSON.stringify([...new Set(Array.from(content.matchAll(/\/media\/([0-9a-f]{32})(?![0-9a-f])/g), match => match[1]))]);
}

export async function publishDocument(id: string, value: object, revision: number, defaults: object) {
  const db = database();
  const content = JSON.stringify(value);
  const statement = revision === 0
    ? db.prepare(`INSERT INTO cms_documents (id, content, previous_content, updated_at)
        SELECT ?, ?, ?, CURRENT_TIMESTAMP WHERE ${mediaReady} ON CONFLICT(id) DO NOTHING`)
      .bind(id, content, JSON.stringify(defaults), mediaIds(content))
    : db.prepare(`UPDATE cms_documents SET previous_content = content, content = ?, revision = revision + 1,
        updated_at = CURRENT_TIMESTAMP WHERE id = ? AND revision = ? AND ${mediaReady}`)
      .bind(content, id, revision, mediaIds(content));
  return (await statement.run()).meta.changes === 1;
}

export async function restoreDocument(id: string, revision: number) {
  const row = await readDocument(id);
  if (!row?.previous_content || row.revision !== revision) return null;
  const result = await database().prepare(`UPDATE cms_documents SET content = previous_content,
    previous_content = content, revision = revision + 1, updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND revision = ? AND ${mediaReady}`).bind(id, revision, mediaIds(row.previous_content)).run();
  return result.meta.changes === 1 ? { content: row.previous_content } : null;
}
