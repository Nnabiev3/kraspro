const assert = require("node:assert/strict");
const { parse } = require("next/dist/compiled/node-html-parser");
const { releaseOrigin } = require("../lib/site-origin.cjs");

const supplied = process.argv[2] || releaseOrigin;
const base = new URL(supplied);
const local = ["127.0.0.1", "localhost"].includes(base.hostname) && base.protocol === "http:";
assert.ok(local || base.origin === releaseOrigin, "Pass a loopback test server or the KrasPro release origin.");
const preview = process.argv.includes("--preview");
const localCanonical = process.argv.find(arg => arg.startsWith("--canonical="))?.slice("--canonical=".length);
const expected = local && localCanonical ? new URL(localCanonical).origin : releaseOrigin;
assert.ok(expected === releaseOrigin || (local && ["127.0.0.1", "localhost"].includes(new URL(expected).hostname)), "Unexpected canonical test host.");
const fetchPath = path => fetch(new URL(path, base.origin), { redirect: "manual", signal: AbortSignal.timeout(60000) });
const noindex = (res, root) => /noindex/i.test(res.headers.get("x-robots-tag") || "")
  || root.querySelectorAll('meta[name="robots"],meta[name="googlebot"]').some(el => /noindex/i.test(el.getAttribute("content") || ""));
const get = (root, selector, attribute) => root.querySelector(selector)?.getAttribute(attribute);
const localize = pathname => new URL(pathname, expected).href;
const read = async path => {
  const res = await fetchPath(path);
  const body = await res.text();
  assert.equal(res.status, 200, path);
  return [res, body];
};

(async () => {
  const [, robots] = await read("/robots.txt");
  const [, sitemap] = await read("/sitemap.xml");
  const links = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/gs)].map(entry => entry[1]);
  assert.match(robots, /Disallow:\s*\/admin/i);
  if (preview) {
    assert.equal(links.length, 0);
    assert.doesNotMatch(robots, /^Sitemap:/mi);
    for (const path of ["/", "/kitchen-remodeling-baltimore-md", "/home-remodeling-towson-md"]) {
      const [res, body] = await read(path);
      assert.match(res.headers.get("x-robots-tag") || "", /noindex/);
      assert.ok(noindex(res, parse(body)), path);
    }
    console.log("Preview: noindex header on tested pages, no advertised sitemap or sitemap entries");
    return;
  }
  assert.ok(robots.includes("Sitemap: " + localize("/sitemap.xml")));
  assert.ok(links.length > 200 && new Set(links).size === links.length, "Empty or duplicate sitemap");
  const pageErrors = [], imagePaths = new Set();
  let next = 0, contractorCount = 0;
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (next < links.length) {
      const url = new URL(links[next++]);
      const path = url.pathname;
      try {
        assert.equal(url.origin, expected, "Sitemap origin");
        const [res, body] = await read(path);
        const root = parse(body);
        assert.equal(new URL(get(root, 'link[rel="canonical"]', "href") || "").href, url.href, "Canonical mismatch");
        assert.equal(new URL(get(root, 'meta[property="og:url"]', "content") || "").href, url.href, "OG URL mismatch");
        assert.equal(root.querySelectorAll("main h1").length, 1, "H1 count");
        assert.ok(!noindex(res, root), "Indexable sitemap page marked noindex");
        const image = new URL(get(root, 'meta[property="og:image"]', "content") || "");
        assert.ok(image.protocol === "https:" || (local && image.origin === expected), "Invalid OG image scheme");
        if (image.origin === expected) imagePaths.add(image.pathname + image.search);
        const data = root.querySelectorAll('script[type="application/ld+json"]').flatMap(el => {
          const value = JSON.parse(el.rawText);
          return value["@graph"] || value;
        });
        const contractors = data.filter(x => x["@type"] === "GeneralContractor");
        assert.equal(contractors.length, 1, "Expected a single contractor");
        assert.equal(contractors[0]["@id"], localize("/") + "#business");
        assert.equal(contractors[0].url, localize("/"));
        if (path.endsWith("-md") && !path.startsWith("/home-remodeling-")) {
          const service = data.find(x => x["@type"] === "Service");
          assert.equal(service?.url, url.href);
          assert.equal(service?.provider?.["@id"], contractors[0]["@id"]);
          assert.equal(service?.areaServed?.["@type"], "City");
        }
        contractorCount++;
      } catch (error) {
        pageErrors.push(path + ": " + error.message);
      }
    }
  }));
  for (const path of imagePaths) {
    const res = await fetchPath(path);
    if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) pageErrors.push("OG image: " + path + " (" + res.status + ")");
    await res.body?.cancel();
  }
  if (pageErrors.length) throw new Error(pageErrors.join("\n"));
  console.log(JSON.stringify({ sitemap: links.length, uniqueContractor: contractorCount, sameOriginOgImages: imagePaths.size, expected }));
})().catch(error => { console.error(error.message); process.exitCode = 1; });
