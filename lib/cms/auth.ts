import "server-only";
import { cookies, headers } from "next/headers";
import { trustedClientAddress } from "../requestPolicy";
import { storageReady } from "./storage";
import { usesMysql } from "../storage/storageDriver";

const cookie = "kraspro_session";
const duration = 8 * 60 * 60;
const encoder = new TextEncoder();
const now = () => Math.floor(Date.now() / 1000);

function hex(value: ArrayBuffer | Uint8Array) {
  return Array.from(new Uint8Array(value), byte => byte.toString(16).padStart(2, "0")).join("");
}

export function editorPassword() {
  const value = process.env.KRASPRO_ADMIN_PASSWORD ?? process.env.ADMIN_PASSWORD;
  return value && value.length >= 24 ? value : undefined;
}

async function hash(value: string) {
  return hex(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
}

async function passwordHash(password: string, token: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, encoder.encode(token)));
}

export async function sameOrigin() {
  const request = await headers();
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
  const token = (await cookies()).get(cookie)?.value;
  const password = editorPassword();
  if (!token || !password || !storageReady() || !/^[0-9a-f]{64}$/.test(token)) return null;
  const session = await passwordHash(password, token);
  const { mysqlHasSession } = await import("../storage/mysqlAuth");
  const active = await mysqlHasSession(session, now());
  return active ? { session, csrf: await hash("kraspro-csrf:" + token) } : null;
}

export async function validMutation(csrf: unknown) {
  return await sameOrigin() && typeof csrf === "string" && csrf === (await editorSession())?.csrf;
}

async function claimLoginAttempt() {
  const address = trustedClientAddress(await headers()) ?? "shared";
  const { claimMysqlLoginAttempt } = await import("../storage/mysqlAuth");
  return claimMysqlLoginAttempt(await hash(address));
}

export async function signIn(attempt: string) {
  const password = editorPassword();
  if (!await sameOrigin() || !password || !storageReady() || attempt.length > 1024) return "invalid";
  const time = now();
  if (!await claimLoginAttempt()) return "limited";

  const actual = await hash(attempt);
  const expected = await hash(password);
  let mismatch = 0;
  for (let index = 0; index < expected.length; index++) mismatch |= actual.charCodeAt(index) ^ expected.charCodeAt(index);
  if (mismatch) return "invalid";

  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const digest = await passwordHash(password, token);
  const { mysqlCreateSession } = await import("../storage/mysqlAuth");
  await mysqlCreateSession(digest, time, time + duration);
  (await cookies()).set(cookie, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: duration,
  });
  return "success";
}

export async function signOut(csrf: FormDataEntryValue | null) {
  if (!await sameOrigin() || typeof csrf !== "string") return;
  const auth = await editorSession();
  if (!auth || csrf !== auth.csrf) return;
  const { mysqlDeleteSession } = await import("../storage/mysqlAuth");
  await mysqlDeleteSession(auth.session);
  (await cookies()).delete(cookie);
}
