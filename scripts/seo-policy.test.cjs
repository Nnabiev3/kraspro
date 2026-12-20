const assert = require("node:assert/strict");
const test = require("node:test");
const { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD, PHASE_PRODUCTION_SERVER } = require("next/constants");
const config = require("../next.config");
const { configuredOrigin, releaseOrigin, isPreview, requireReleaseOrigin } = require("../lib/site-origin.cjs");

test("release origin cannot fall back to a localhost, preview, or foreign address", () => {
  for (const bad of [undefined, "", "http://localhost:3000", "https://127.0.0.1",
    "https://example.workers.dev", "https://example.preview.c38.airoapp.ai",
    "https://krasprollc.com", "http://www.krasprollc.com", releaseOrigin + "/path",
    releaseOrigin + "/?next=1", releaseOrigin + "/#fragment", "https://name@www.krasprollc.com"]) {
    assert.throws(() => requireReleaseOrigin(bad), /Release requires/);
  }
  assert.doesNotThrow(() => requireReleaseOrigin(releaseOrigin));
  assert.equal(configuredOrigin("http://localhost:3485")?.origin, "http://localhost:3485");
});

test("preview mode is explicit, independent of the canonical", async () => {
  assert.equal(isPreview({ NEXT_PUBLIC_SITE_URL: releaseOrigin }), false);
  assert.equal(isPreview({ SITE_ENV: "preview", NEXT_PUBLIC_SITE_URL: releaseOrigin }), true);
  assert.equal(isPreview({ KRASPRO_PREVIEW: "1" }), true);
  const old = Object.fromEntries(["SITE_ENV", "KRASPRO_PREVIEW", "NEXT_PUBLIC_SITE_URL"].map(key => [key, process.env[key]]));
  try {
    delete process.env.SITE_ENV;
    delete process.env.KRASPRO_PREVIEW;
    process.env.NEXT_PUBLIC_SITE_URL = "http://localhost:3485";
    assert.throws(() => config(PHASE_PRODUCTION_SERVER));
    assert.ok(config(PHASE_DEVELOPMENT_SERVER));
    process.env.NEXT_PUBLIC_SITE_URL = releaseOrigin;
    const productionHeaders = await config(PHASE_PRODUCTION_BUILD).headers();
    assert.ok(!productionHeaders[0].headers.some(header => header.key === "X-Robots-Tag"));
    const hostRule = new RegExp("^" + productionHeaders[1].has[0].value + "$");
    assert.ok(hostRule.test("example.preview.c38.airoapp.ai"));
    assert.ok(!hostRule.test("www.krasprollc.com"));
    process.env.SITE_ENV = "preview";
    assert.ok((await config(PHASE_PRODUCTION_BUILD).headers())[0].headers.some(
      header => header.key === "X-Robots-Tag" && header.value === "noindex, nofollow"
    ));
  } finally {
    for (const [key, value] of Object.entries(old)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
});

test("hosting without build variables produces review-only output with the standard runtime path", async () => {
  const keys = ["SITE_ENV", "KRASPRO_PREVIEW", "NEXT_PUBLIC_SITE_URL", "KRASPRO_VERIFY_BUILD"];
  const old = Object.fromEntries(keys.map(key => [key, process.env[key]]));
  const tag = async config => (await config.headers())[0].headers.find(header => header.key === "X-Robots-Tag")?.value;
  try {
    for (const key of keys) delete process.env[key];
    const build = config(PHASE_PRODUCTION_BUILD);
    assert.equal(await tag(build), "noindex, nofollow");
    assert.equal(build.distDir, ".next");
    assert.equal(await tag(config(PHASE_PRODUCTION_SERVER)), "noindex, nofollow");
    process.env.SITE_ENV = "preview";
    assert.equal(config(PHASE_PRODUCTION_SERVER).distDir, build.distDir);
    assert.equal(await tag(config(PHASE_PRODUCTION_SERVER)), "noindex, nofollow");
    process.env.KRASPRO_VERIFY_BUILD = "1";
    assert.equal(config(PHASE_PRODUCTION_BUILD).distDir, "preview-build");
    delete process.env.KRASPRO_VERIFY_BUILD;
    process.env.SITE_ENV = "production";
    assert.throws(() => config(PHASE_PRODUCTION_BUILD), /Release requires/);
    assert.throws(() => config(PHASE_PRODUCTION_SERVER), /Release requires/);
    process.env.NEXT_PUBLIC_SITE_URL = "https://foreign.example";
    assert.throws(() => config(PHASE_PRODUCTION_BUILD), /Release requires/);
    process.env.NEXT_PUBLIC_SITE_URL = releaseOrigin;
    assert.equal(await tag(config(PHASE_PRODUCTION_BUILD)), undefined);
    assert.equal(config(PHASE_PRODUCTION_SERVER).distDir, ".next");
    assert.equal(await tag(build), "noindex, nofollow", "a review build must not become indexable via runtime configuration");
  } finally {
    for (const [key, value] of Object.entries(old)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
});
