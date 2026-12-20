const { PHASE_PRODUCTION_BUILD, PHASE_PRODUCTION_SERVER } = require("next/constants");
const { isPreview, requireReleaseOrigin } = require("./lib/site-origin.cjs");

const cloudflare = process.env.KRASPRO_TARGET === "cloudflare";

function createConfig(preview) {
  /** @type {import('next').NextConfig} */
  return {
    webpack(config, { webpack }) {
      config.module.rules.push({ test: /mysql-schema\.sql$/, type: "asset/source" });
      if (cloudflare) {
        config.plugins.push(new webpack.NormalModuleReplacementPlugin(/(?:^|\/)mysqlDatabase$/, resource => {
          resource.request += ".cloudflare";
        }));
      }
      return config;
    },
    // Hosting may add preview flags only at runtime. Both phases need the same distDir.
    distDir: process.env.KRASPRO_VERIFY_BUILD === "1" ? "preview-build" : ".next",
    outputFileTracingRoot: __dirname,
    poweredByHeader: false,
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            ...(preview ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; form-action 'self'" },
          ],
        },
        {
          source: "/:path*",
          has: [{ type: "host", value: "(?:.+[.]workers[.]dev|.+[.]airoapp[.]ai)" }],
          headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
        },
        ...["/admin/:path*", "/api/:path*"].map(source => ({
          source,
          headers: [
            { key: "X-Frame-Options", value: "DENY" },
            { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'" },
            { key: "Cache-Control", value: "private, no-store" },
          ],
        })),
      ];
    },
    async redirects() {
      return [
        { source: "/services/decks-siding-fence", destination: "/services/deck-building", permanent: true },
        { source: "/services/exterior-painting", destination: "/services/exterior-painting-carpentry", permanent: true },
        { source: "/services/door-and-window-installation", destination: "/services/window-door-renewal", permanent: true },
        { source: "/services/historic-building-restoration", destination: "/services/house-restoration", permanent: true },
        { source: "/services/roofing-gutters-shutters", destination: "/services", permanent: true },
        { source: "/services/garage-additions", destination: "/services", permanent: true },
      ];
    },
  };
}

module.exports = phase => {
  const productionPhase = phase === PHASE_PRODUCTION_BUILD || phase === PHASE_PRODUCTION_SERVER;
  const env = productionPhase ? { ...process.env, NODE_ENV: "production" } : process.env;
  const preview = isPreview(env);
  if (productionPhase && !preview) requireReleaseOrigin(env.NEXT_PUBLIC_SITE_URL);
  return createConfig(preview);
};
