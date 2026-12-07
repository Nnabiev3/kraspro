import "server-only";
import { usesMysql } from "../storage/storageDriver";

export const maxPhotoBytes = 5 * 1024 * 1024;
export const mediaId = /^[a-f0-9]{32}$/;
const ownerPhotoFormat = /\.(jpe?g|png|webp)$/i;

export async function listMedia(offset: number) {
  return (await import("../storage/mysqlMedia")).mysqlListMedia(offset);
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
  if (!usesMysql()) return { error: "unavailable" } as const;
  const name = new URL(request.url).searchParams.get("name") ?? "";
  const parts = ownerPhotoFormat.exec(name);
  if (!parts) return { error: "invalid" } as const;
  const body = await photoBody(request);
  if (!body || !photoMatches(body, parts[1].toLowerCase())) return { error: "invalid" } as const;

  const id = crypto.randomUUID().replaceAll("-", "");
  const cleanName = name.replace(ownerPhotoFormat, "").replace(/[^\p{L}\p{N} _.-]/gu, "").slice(0, 100).trim() || id;
  const extension = parts[1].toLowerCase();
  const contentType = extension === "png" ? "image/png" : extension === "webp" ? "image/webp" : "image/jpeg";
  return (await import("../storage/mysqlMedia")).mysqlUploadMedia(id, cleanName, body, contentType);
}

export async function readMedia(id: string) {
  if (!usesMysql()) return null;
  return (await import("../storage/mysqlMedia")).mysqlReadMedia(id);
}

export async function removeMedia(id: string) {
  if (!usesMysql()) return "unavailable";
  return (await import("../storage/mysqlMedia")).mysqlDeleteMedia(id);
}
