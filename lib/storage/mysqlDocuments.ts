import "server-only";
import type { PoolConnection, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { getMysqlDatabase } from "./mysqlDatabase";

type Executor = Pick<PoolConnection, "execute">;
type DocumentRow = RowDataPacket & { content: string; previous_content: string | null; revision: number };

export async function mysqlTransaction<T>(work: (connection: PoolConnection) => Promise<T>) {
  const pool = await getMysqlDatabase();
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const result = await work(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback().catch(() => connection.destroy());
    throw error;
  } finally {
    connection.release();
  }
}

export function mysqlContentWrite<T>(work: (connection: PoolConnection) => Promise<T>) {
  return mysqlTransaction(async connection => {
    // All document writes and photo deletes acquire this row before reading references.
    await connection.execute("INSERT INTO kraspro_cms_write_lock (id) VALUES (1) ON DUPLICATE KEY UPDATE id = 1");
    return work(connection);
  });
}

export async function mysqlReadDocument(id: string, executor?: Executor) {
  const db = executor ?? await getMysqlDatabase();
  const [rows] = await db.execute<DocumentRow[]>(
    "SELECT content, previous_content, revision FROM kraspro_cms_documents WHERE id = ?", [id],
  );
  return rows[0] ?? null;
}

async function photosExist(db: Executor, ids: string[]) {
  if (ids.length === 0) return true;
  const [rows] = await db.execute<RowDataPacket[]>(
    `SELECT id FROM kraspro_cms_media WHERE id IN (${ids.map(() => "?").join(",")})`, ids,
  );
  return rows.length === ids.length;
}

export function mysqlSeedDocument(id: string, build: (row: DocumentRow | null, old: DocumentRow | null) => object | null) {
  return mysqlContentWrite(async db => {
    const row = await mysqlReadDocument(id, db);
    const old = !row && id.startsWith("hub:") ? await mysqlReadDocument("page:" + id.slice(4), db) : null;
    const value = build(row, old);
    if (value === null && row) return row;
    const content = JSON.stringify(value);
    if (!row) {
      await db.execute("INSERT INTO kraspro_cms_documents (id, content) VALUES (?, ?)", [id, content]);
      return { content, previous_content: null, revision: 1 };
    }
    await db.execute("UPDATE kraspro_cms_documents SET content = ?, revision = revision + 1 WHERE id = ? AND revision = ?",
      [content, id, row.revision]);
    return { ...row, content, revision: row.revision + 1 };
  });
}

export function mysqlPublishDocument(id: string, content: string, revision: number, defaults: object, ids: string[]) {
  return mysqlContentWrite(async db => {
    if (!await photosExist(db, ids)) return false;
    if (revision === 0) {
      if (await mysqlReadDocument(id, db)) return false;
      await db.execute("INSERT INTO kraspro_cms_documents (id, content, previous_content) VALUES (?, ?, ?)",
        [id, content, JSON.stringify(defaults)]);
      return true;
    }
    const [result] = await db.execute<ResultSetHeader>(
      "UPDATE kraspro_cms_documents SET previous_content = content, content = ?, revision = revision + 1 WHERE id = ? AND revision = ?",
      [content, id, revision],
    );
    return result.affectedRows === 1;
  });
}

export function mysqlRestoreDocument(id: string, revision: number, mediaIds: (content: string) => string[]) {
  return mysqlContentWrite(async db => {
    const row = await mysqlReadDocument(id, db);
    if (!row?.previous_content || row.revision !== revision || !await photosExist(db, mediaIds(row.previous_content))) return null;
    const [result] = await db.execute<ResultSetHeader>(
      "UPDATE kraspro_cms_documents SET content = ?, previous_content = ?, revision = revision + 1 WHERE id = ? AND revision = ?",
      [row.previous_content, row.content, id, revision],
    );
    return result.affectedRows === 1 ? { content: row.previous_content } : null;
  });
}
