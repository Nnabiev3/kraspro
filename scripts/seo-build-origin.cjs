const { loadEnvConfig } = require("@next/env");
const { isPreview, requireReleaseOrigin } = require("../lib/site-origin.cjs");

loadEnvConfig(process.cwd(), false);
if (!isPreview(process.env)) requireReleaseOrigin(process.env.NEXT_PUBLIC_SITE_URL);
