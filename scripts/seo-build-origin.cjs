const { loadEnvConfig } = require("@next/env");
const { isPreview, requireReleaseOrigin } = require("../lib/site-origin.cjs");

loadEnvConfig(process.cwd(), false);
const env = { ...process.env, NODE_ENV: "production" };
if (!isPreview(env)) requireReleaseOrigin(env.NEXT_PUBLIC_SITE_URL);
