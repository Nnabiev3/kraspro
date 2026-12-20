import "server-only";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { getMysqlDatabase } from "./mysqlDatabase";
import { mysqlTransaction } from "./mysqlDocuments";

const loginLimitReached = Symbol("login limit reached");

export async function claimMysqlLoginAttempt(client: string) {
  return mysqlTransaction(async db => {
    for (const [key, limit] of [["global", 100], [client, 5]] as const) {
      await db.execute(
        `INSERT INTO kraspro_cms_login_attempts (client, window_id, attempts) VALUES (?, 0, 0)
          ON DUPLICATE KEY UPDATE client = client`, [key],
      );
      const [result] = await db.execute<ResultSetHeader>(
        `UPDATE kraspro_cms_login_attempts
         SET attempts = IF(window_id = UNIX_TIMESTAMP() DIV 900, attempts + 1, 1),
             window_id = UNIX_TIMESTAMP() DIV 900
         WHERE client = ? AND (window_id <> UNIX_TIMESTAMP() DIV 900 OR attempts < ?)`,
        [key, limit],
      );
      if (result.affectedRows !== 1) throw loginLimitReached;
    }
    await db.execute("DELETE FROM kraspro_cms_login_attempts WHERE window_id < UNIX_TIMESTAMP() DIV 900 - 1 LIMIT 100");
    return true;
  }).catch(error => {
    if (error === loginLimitReached) return false;
    throw error;
  });
}

export async function mysqlHasSession(token: string, time: number) {
  const db = await getMysqlDatabase();
  const [rows] = await db.execute<RowDataPacket[]>(
    "SELECT token_hash FROM kraspro_cms_sessions WHERE token_hash = ? AND expires_at > ?", [token, time],
  );
  return rows.length === 1;
}

export async function mysqlCreateSession(token: string, time: number, expires: number) {
  const db = await getMysqlDatabase();
  await db.execute("DELETE FROM kraspro_cms_sessions WHERE expires_at <= ?", [time]);
  await db.execute("INSERT INTO kraspro_cms_sessions (token_hash, expires_at) VALUES (?, ?)", [token, expires]);
}

export async function mysqlDeleteSession(token: string) {
  const db = await getMysqlDatabase();
  await db.execute("DELETE FROM kraspro_cms_sessions WHERE token_hash = ?", [token]);
}
