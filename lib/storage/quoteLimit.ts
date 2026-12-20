import "server-only";
import { createHash } from "node:crypto";
import type { ResultSetHeader } from "mysql2/promise";
import { usesMysql } from "./storageDriver";
import { trustedClientAddress } from "../requestPolicy";

const limited = Symbol("quote limit reached");
const local = new Map<string, number>();
let localWindow = -1;
const digest = (id: string) => createHash("sha256").update(id).digest("hex");

export async function claimQuote(headers: Headers) {
  const client = trustedClientAddress(headers);
  const quotas: [string, number][] = [[digest("global"), 60]];
  if (client) quotas.push([digest("address:" + client), 5]);
  if (!usesMysql()) {
    // At most 60 accepted client keys plus one global key per ten-minute window.
    const windowId = Math.floor(Date.now() / 600_000);
    if (localWindow !== windowId) {
      local.clear();
      localWindow = windowId;
    }
    if (quotas.some(([key, max]) => (local.get(key) ?? 0) >= max)) return false;
    for (const [key] of quotas) local.set(key, (local.get(key) ?? 0) + 1);
    return true;
  }

  const { mysqlTransaction } = await import("./mysqlDocuments");
  return mysqlTransaction(async db => {
    // Always lock the global bucket first; failure of any quota rolls back both.
    for (const [key, max] of quotas) {
      await db.execute(
        "INSERT INTO kraspro_quote_limits (bucket, window_id, attempts) VALUES (?, 0, 0) ON DUPLICATE KEY UPDATE bucket = bucket",
        [key],
      );
      const [result] = await db.execute<ResultSetHeader>(
        `UPDATE kraspro_quote_limits
         SET attempts = IF(window_id = UNIX_TIMESTAMP() DIV 600, attempts + 1, 1),
             window_id = UNIX_TIMESTAMP() DIV 600
         WHERE bucket = ? AND (window_id <> UNIX_TIMESTAMP() DIV 600 OR attempts < ?)`,
        [key, max],
      );
      if (result.affectedRows !== 1) throw limited;
    }
    await db.execute("DELETE FROM kraspro_quote_limits WHERE window_id < UNIX_TIMESTAMP() DIV 600 - 1 LIMIT 100");
    return true;
  }).catch(error => {
    if (error === limited) return false;
    throw error;
  });
}
