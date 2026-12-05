import { createPool, type Pool } from "mysql2/promise";
import schema from "./mysql-schema.sql";

const processState = globalThis as typeof globalThis & { krasproMysqlDatabase?: Promise<Pool> };

function required(key: string) {
  const value = process.env[key];
  if (!value) {
    throw Object.assign(new Error(`Missing ${key}.`), { code: "MYSQL_CONFIG_MISSING" });
  }
  return value;
}

async function connect() {
  const configuredPort = required("DB_PORT");
  const port = Number(configuredPort);
  if (!/^\d+$/.test(configuredPort) || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw Object.assign(new Error("Invalid DB_PORT."), { code: "MYSQL_CONFIG_PORT" });
  }
  const options = {
    host: required("DB_HOST"),
    port,
    database: required("DB_NAME"),
    user: required("DB_USER"),
    password: required("DB_PASSWORD"),
    ssl: { rejectUnauthorized: true, verifyIdentity: true },
    charset: "utf8mb4",
    connectionLimit: 5,
    connectTimeout: 10000,
  };
  let pool: Pool | undefined;
  try {
    pool = createPool(options);
    for (const statement of schema.split(";").map(value => value.trim()).filter(Boolean)) {
      await pool.query(statement);
    }
    return pool;
  } catch (error) {
    await pool?.end().catch(() => undefined);
    // Startup errors reach the hosting logs. Keep the driver code without its raw payload.
    const driverCode = error instanceof Error && "code" in error ? error.code : undefined;
    const code = typeof driverCode === "string" && /^[A-Z][A-Z0-9_]{1,63}$/.test(driverCode)
      ? driverCode
      : "MYSQL_STARTUP_FAILED";
    throw Object.assign(new Error(`MySQL startup failed (${code}).`), { code });
  }
}

export function getMysqlDatabase() {
  processState.krasproMysqlDatabase ??= connect().catch(error => {
    delete processState.krasproMysqlDatabase;
    throw error;
  });
  return processState.krasproMysqlDatabase;
}
