import "server-only";
import { cookies, headers } from "next/headers";
import { database, storageReady, workerEnv } from "./storage";
import { usesMysql } from "../storage/storageDriver";

const cookie = "kraspro_session";
const duration = 8 * 60 * 60;
const windowSeconds = 15 * 60;
const encoder = new TextEncoder();
const now = () => Math.floor(Date.now() / 1000);

function hex(value: ArrayBuffer | Uint8Array) {
  return Array.from(new Uint8Array(value), byte => byte.toString(16).padStart(2, "0")).join("");
}

export function editorPassword() {
  const value = usesMysql()
    ? process.env.KRASPRO_ADMIN_PASSWORD ?? process.env.ADMIN_PASSWORD
    : workerEnv()?.KRASPRO_ADMIN_PASSWORD ?? process.env.KRASPRO_ADMIN_PASSWORD;
  return value && value.length >= 24 ? value : undefined;
}

async function hash(value: string) {
  return hex(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
}

async function passwordHash(password: string, token: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, encoder.encode(token)));
}

export function sameOrigin() {
  const request = headers();
  const origin = request.get("origin");
  const host = request.get("host");
  if (!origin || !host) return false;
  try {
    const source = new URL(origin);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(source.hostname);
    const canonical = usesMysql() && process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;
    return source.origin === origin && (source.host === host || origin === canonical)
      && (source.protocol === "https:" || source.protocol === "http:" && local);
  } catch {
    return false;
  }
}

export async function editorSession() {
  const token = cookies().get(cookie)?.value;
  const password = editorPassword();
  if (!token || !password || !storageReady() || !/^[0-9a-f]{64}$/.test(token)) return null;
  const session = await passwordHash(password, token);
  const active = usesMysql()
    ? await (await import("../storage/mysqlAuth")).mysqlHasSession(session, now())
    : await database().prepare("SELECT expires_at FROM cms_sessions WHERE token_hash = ? AND expires_at > ?")
      .bind(session, now()).first<{ expires_at: number }>();
  return active ? { session, csrf: await hash("kraspro-csrf:" + token) } : null;
}

export async function validMutation(csrf: unknown) {
  return sameOrigin() && typeof csrf === "string" && csrf === (await editorSession())?.csrf;
}

async function claimLoginAttempt(time: number) {
  const request = headers();
  if (usesMysql()) {
    const address = request.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "local";
    return (await import("../storage/mysqlAuth")).claimMysqlLoginAttempt(await hash(address));
  }
  const address = request.get("cf-connecting-ip") ?? "local";
  const db = database();
  await db.prepare("DELETE FROM cms_login_limits WHERE expires_at <= ?").bind(time).run();
  const limit = await db.prepare(`INSERT INTO cms_login_limits (address_hash, attempts, expires_at) VALUES (?, 1, ?)
    ON CONFLICT(address_hash) DO UPDATE SET attempts = attempts + 1 WHERE attempts < 6
    RETURNING attempts`).bind(await hash(address), time + windowSeconds).first<{ attempts: number }>();
  return Boolean(limit && limit.attempts <= 5);
}

export async function signIn(attempt: string) {
  const password = editorPassword();
  if (!sameOrigin() || !password || !storageReady() || attempt.length > 1024) return "invalid";
  const time = now();
  if (!await claimLoginAttempt(time)) return "limited";

  const actual = await hash(attempt);
  const expected = await hash(password);
  let mismatch = 0;
  for (let index = 0; index < expected.length; index++) mismatch |= actual.charCodeAt(index) ^ expected.charCodeAt(index);
  if (mismatch) return "invalid";

  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const digest = await passwordHash(password, token);
  if (usesMysql()) {
    await (await import("../storage/mysqlAuth")).mysqlCreateSession(digest, time, time + duration);
  } else {
    const db = database();
    await db.prepare("DELETE FROM cms_sessions WHERE expires_at <= ?").bind(time).run();
    await db.prepare("INSERT INTO cms_sessions (token_hash, expires_at) VALUES (?, ?)").bind(digest, time + duration).run();
  }
  cookies().set(cookie, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: duration,
  });
  return "success";
}

export async function signOut(csrf: FormDataEntryValue | null) {
  if (!sameOrigin() || typeof csrf !== "string") return;
  const auth = await editorSession();
  if (!auth || csrf !== auth.csrf) return;
  if (usesMysql()) {
    await (await import("../storage/mysqlAuth")).mysqlDeleteSession(auth.session);
  } else {
    await database().prepare("DELETE FROM cms_sessions WHERE token_hash = ?").bind(auth.session).run();
  }
  cookies().delete(cookie);
}
