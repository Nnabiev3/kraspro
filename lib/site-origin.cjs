const releaseOrigin = "https://www.krasprollc.com";

function configuredOrigin(value) {
  if (typeof value !== "string" || !value.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password
        || url.pathname !== "/" || url.hash || url.search) return undefined;
    return url;
  } catch {
    return undefined;
  }
}

function isPreview(env) {
  return env.KRASPRO_PREVIEW === "1" || env.SITE_ENV === "preview";
}

function requireReleaseOrigin(value) {
  if (configuredOrigin(value)?.origin !== releaseOrigin) {
    throw new Error("Release requires NEXT_PUBLIC_SITE_URL=" + releaseOrigin
      + ". For non-public review, use SITE_ENV=preview.");
  }
}

module.exports = { releaseOrigin, configuredOrigin, isPreview, requireReleaseOrigin };
