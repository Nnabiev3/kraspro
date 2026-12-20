import { isIP } from "node:net";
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

function connectionDiagnostic(error: unknown, user: string, password: string) {
  const secrets = [user, password].flatMap(value => [
    value,
    JSON.stringify(value).slice(1, -1),
    new URLSearchParams({ value }).toString().slice("value=".length),
    encodeURIComponent(Buffer.from(value).toString()),
  ]);
  const secretPattern = new RegExp(
    secrets.sort((a, b) => b.length - a.length).map(value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"),
    "g",
  );
  const redact = (value: string) => value
    .replace(/\b(?:jdbc:)?[a-z][a-z\d+.-]*:\/\/[^\s"'<>]+/gi, "[redacted]")
    .replace(/\b(?:host|server|data source|database|user(?:\s*id|name)?|uid|password|pwd)\s*=\s*[^;\r\n]+(?:;\s*[\w .-]+\s*=\s*[^;\r\n]*)+/gi, "[redacted]")
    .replace(/\b(?:db[_-])?(?:user(?:name)?|password|passwd|pwd|dsn|connection[ _-]?string)"?\s*[:=]\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\s,;]+)/gi, "[redacted]")
    .replace(secretPattern, "[redacted]");

  function describe(value: unknown, depth: number): { code?: string; message?: string; cause?: unknown } {
    if (depth === 5) return { message: "[cause chain truncated]" };
    if (typeof value === "string") return { message: redact(value) };
    if (typeof value !== "object" || value === null) return {};

    const { code, message, cause } = value as { code?: unknown; message?: unknown; cause?: unknown };
    return {
      ...(typeof code === "string" || typeof code === "number" ? { code: redact(String(code)) } : {}),
      ...(typeof message === "string" ? { message: redact(message) } : {}),
      ...(cause !== undefined ? { cause: describe(cause, depth + 1) } : {}),
    };
  }

  return describe(error, 0);
}

async function connect() {
  const configuredPort = required("DB_PORT");
  const port = Number(configuredPort);
  if (!/^\d+$/.test(configuredPort) || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw Object.assign(new Error("Invalid DB_PORT."), { code: "MYSQL_CONFIG_PORT" });
  }
  const ca = process.env.DB_TLS_CA?.trim().replace(/\\n/g, "\n");
  const mode = process.env.DB_TLS_STRICT?.trim();
  if (mode && mode !== "1" && mode !== "0") {
    throw Object.assign(new Error("Invalid DB_TLS_STRICT."), { code: "MYSQL_CONFIG_TLS" });
  }
  const strict = Boolean(ca) || mode === "1";
  const host = required("DB_HOST");
  // mysql2 omits the hostname identity check for IP literals.
  if (strict && isIP(host)) {
    throw Object.assign(new Error("Strict TLS requires a DNS hostname."), { code: "MYSQL_CONFIG_TLS_HOST" });
  }
  const options = {
    host,
    port,
    database: required("DB_NAME"),
    user: required("DB_USER"),
    password: required("DB_PASSWORD"),
    // GoDaddy compatibility is limited to this pool. A configured CA always enforces verification.
    ssl: { rejectUnauthorized: strict, verifyIdentity: strict, ...(ca ? { ca } : {}) },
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
    const diagnostic = connectionDiagnostic(error, options.user, options.password);
    console.error("MySQL connection or initialization failed", JSON.stringify(diagnostic));
    const driverCode = diagnostic.code;
    const code = driverCode && /^[A-Z][A-Z0-9_]{1,63}$/.test(driverCode)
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
