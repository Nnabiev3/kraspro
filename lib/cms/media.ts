import "server-only";
import { database, workerEnv } from "./storage";
import { usesMysql } from "../storage/storageDriver";

export const maxPhotoBytes = 5 * 1024 * 1024;
export const mediaId = /^[a-f0-9]{32}$/;
type Media = { id: string; name: string; deleting: number };
const ownerPhotoFormat = /\.(jpe?g|png|webp)$/i;

export async function listMedia(offset: number, picker: boolean) {
  if (usesMysql()) return (await import("../storage/mysqlMedia")).mysqlListMedia(offset);
  const { results } = await database().prepare(`SELECT id, name, deleting FROM cms_media
    WHERE (? = 0 OR deleting = 0) ORDER BY created_at DESC, id DESC LIMIT 25 OFFSET ?`).bind(Number(picker), offset).all<Media>();
  return { items: results.slice(0, 24), more: results.length === 25 };
}

function photoMatches(body: Uint8Array, extension: string) {
  const ascii = (offset: number, length: number) => String.fromCharCode(...body.slice(offset, offset + length));
  switch (extension) {
    case "jpg": case "jpeg": return body[0] === 255 && body[1] === 216 && body[2] === 255;
    case "png": return body[0] === 137 && ascii(1, 7) === "PNG\r\n\x1a\n";
    case "webp": return ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP";
    default: return false;
  }
}

async function photoBody(request: Request) {
  if (!request.body || Number(request.headers.get("content-length")) > maxPhotoBytes) return null;
  const reader = request.body.getReader();
  const bytes = new Uint8Array(maxPhotoBytes);
  let length = 0;
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) return bytes.subarray(0, length);
      if (chunk.value.length + length > maxPhotoBytes) {
        await reader.cancel();
        return null;
      }
      bytes.set(chunk.value, length);
      length += chunk.value.length;
    }
  } finally {
    reader.releaseLock();
  }
}

export async function uploadMedia(request: Request) {
  const mysql = usesMysql();
  const env = mysql ? undefined : workerEnv();
  if (!mysql && (!env?.KRASPRO_MEDIA || !env.KRASPRO_IMAGES)) return { error: "unavailable" } as const;
  const name = new URL(request.url).searchParams.get("name") ?? "";
  const parts = ownerPhotoFormat.exec(name);
  if (!parts) return { error: "invalid" } as const;
  const body = await photoBody(request);
  if (!body || !photoMatches(body, parts[1].toLowerCase())) return { error: "invalid" } as const;

  const id = crypto.randomUUID().replaceAll("-", "");
  const cleanName = name.replace(ownerPhotoFormat, "").replace(/[^\p{L}\p{N} _.-]/gu, "").slice(0, 100).trim() || id;
  if (mysql) {
    const extension = parts[1].toLowerCase();
    const contentType = extension === "png" ? "image/png" : extension === "webp" ? "image/webp" : "image/jpeg";
    return (await import("../storage/mysqlMedia")).mysqlUploadMedia(id, cleanName, body, contentType);
  }
  if (!env?.KRASPRO_MEDIA || !env.KRASPRO_IMAGES) return { error: "unavailable" } as const;

  const input = new ReadableStream<Uint8Array>({ start(controller) { controller.enqueue(body); controller.close(); } });
  let optimized: Response;
  try {
    optimized = (await env.KRASPRO_IMAGES.input(input).transform({ width: 2000, height: 2000, fit: "scale-down" })
      .output({ format: "image/webp", quality: 84 })).response();
  } catch (error) {
    console.error("Photo transform failed", error);
    return { error: "transform" } as const;
  }
  if (!optimized.ok || !optimized.headers.get("content-type")?.startsWith("image/webp")) return { error: "transform" } as const;
  const data = await optimized.arrayBuffer();
  await env.KRASPRO_MEDIA.put(id, data);
  try {
    await database().prepare("INSERT INTO cms_media (id, name, size) VALUES (?, ?, ?)")
      .bind(id, cleanName, data.byteLength).run();
  } catch (error) {
    await env.KRASPRO_MEDIA.delete(id).catch(cleanup => console.error("Photo cleanup failed", cleanup));
    throw error;
  }
  return { item: { id, name: cleanName } } as const;
}

export async function readMedia(id: string) {
  if (usesMysql()) return (await import("../storage/mysqlMedia")).mysqlReadMedia(id);
  const image = await workerEnv()?.KRASPRO_MEDIA?.get(id);
  return image ? { body: image.body, httpEtag: image.httpEtag, size: image.size, contentType: "image/webp" } : null;
}

export async function removeMedia(id: string) {
  if (usesMysql()) return (await import("../storage/mysqlMedia")).mysqlDeleteMedia(id);
  const env = workerEnv();
  if (!env?.KRASPRO_MEDIA) return "unavailable";
  const db = database();
  const result = await db.prepare(`UPDATE cms_media SET deleting = 1 WHERE id = ?
    AND NOT EXISTS (
      SELECT 1 FROM cms_documents
      WHERE instr(content, ?) > 0 OR instr(previous_content, ?) > 0
    )`).bind(id, "/media/" + id, "/media/" + id).run();
  if (!result.meta.changes) {
    const row = await db.prepare("SELECT id FROM cms_media WHERE id = ?").bind(id).first();
    return row ? "used" : "deleted";
  }
  await env.KRASPRO_MEDIA.delete(id);
  await db.prepare("DELETE FROM cms_media WHERE id = ? AND deleting = 1").bind(id).run();
  return "deleted";
}
