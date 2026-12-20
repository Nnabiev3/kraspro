import { isIP } from "node:net";

type RequestHeaders = Pick<Headers, "get">;

// Only enable behind an ingress that overwrites this field and prevents direct access.
export function trustedClientAddress(headers: RequestHeaders) {
  const name = process.env.KRASPRO_TRUSTED_IP_HEADER?.trim().toLowerCase();
  if (name !== "x-real-ip" && name !== "x-forwarded-for") return null;
  const address = headers.get(name)?.trim();
  if (!address || address.includes("%")) return null;
  if (isIP(address) === 4) return address;
  if (isIP(address) === 6) return new URL("http://[" + address + "]").hostname;
  return null;
}

export function acceptsQuoteOrigin(headers: RequestHeaders) {
  const site = headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return false;
  const origin = headers.get("origin");
  if (!origin) return true; // Non-browser clients remain subject to the same quotas.
  try {
    const source = new URL(origin);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(source.hostname);
    if (source.origin !== origin || !(source.protocol === "https:" || (local && source.protocol === "http:"))) return false;
    return source.host === headers.get("host") || (!!process.env.SITE_URL && source.origin === new URL(process.env.SITE_URL).origin);
  } catch {
    return false;
  }
}
