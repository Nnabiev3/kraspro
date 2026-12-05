import "server-only";
import { createHash } from "node:crypto";
import type { RowDataPacket } from "mysql2/promise";
import { getMysqlDatabase } from "./mysqlDatabase";
import { mysqlContentWrite } from "./mysqlDocuments";

type Media = RowDataPacket & { id: string; name: string };
type Photo = RowDataPacket & { content: Buffer; content_type: string; etag: string };

export async function mysqlListMedia(offset: number) {
  const db = await getMysqlDatabase();
  const [rows] = await db.execute<Media[]>(
    "SELECT id, name FROM kraspro_cms_media ORDER BY created_at DESC, id DESC LIMIT 25 OFFSET ?", [offset],
  );
  return { items: rows.slice(0, 24).map(({ id, name }) => ({ id, name, deleting: 0 })), more: rows.length === 25 };
}

export async function mysqlUploadMedia(id: string, name: string, bytes: Uint8Array, contentType: string) {
  const db = await getMysqlDatabase();
  const data = Buffer.from(bytes);
  const etag = JSON.stringify(createHash("sha256").update(data).digest("hex"));
  await db.execute("INSERT INTO kraspro_cms_media (id, name, content_type, etag, content) VALUES (?, ?, ?, ?, ?)",
    [id, name, contentType, etag, data]);
  return { item: { id, name } } as const;
}

export function mysqlDeleteMedia(id: string) {
  return mysqlContentWrite(async db => {
    const url = "/media/" + id;
    const [references] = await db.execute<RowDataPacket[]>(
      "SELECT id FROM kraspro_cms_documents WHERE INSTR(content, ?) > 0 OR INSTR(previous_content, ?) > 0 LIMIT 1", [url, url],
    );
    if (references.length) return "used";
    await db.execute("DELETE FROM kraspro_cms_media WHERE id = ?", [id]);
    return "deleted";
  });
}

export async function mysqlReadMedia(id: string) {
  const db = await getMysqlDatabase();
  const [rows] = await db.execute<Photo[]>("SELECT content, content_type, etag FROM kraspro_cms_media WHERE id = ?", [id]);
  const image = rows[0];
  return image ? {
    body: new Uint8Array(image.content), size: image.content.length, httpEtag: image.etag, contentType: image.content_type,
  } : null;
}
