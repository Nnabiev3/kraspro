const fs = require("node:fs/promises");
const { createHash } = require("node:crypto");
const { resolve, sep } = require("node:path");
const { parse } = require("next/dist/compiled/node-html-parser");
const sharp = require("sharp");
const mapping = require("../data/hero-photo-files.json");

const baseline = "seo-audit/krasprollc.com-2026-12-20/evidence/remediation-crawl.json";
const opts = Object.fromEntries(process.argv.slice(2).map(s => s.split(/=(.*)/s, 2)));
const url = new URL(opts["--base"] || "http://127.0.0.1:3485");
if (!["localhost", "127.0.0.1"].includes(url.hostname) || url.protocol !== "http:") {
  throw new Error("Run only against a local KrasPro server");
}
const pub = resolve("public");
const assetIndex = new Map();
const localPath = (src) => {
  if (!src) return undefined;
  const u = new URL(src, url);
  if (u.origin !== url.origin) return "external:" + u.href;
  return u.pathname === "/_next/image" ? u.searchParams.get("url") : u.pathname;
};
const getMarkup = node => node?.text?.replace(/\s+/g, " ").trim() ?? "";
const words = s => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
const group = (rows, key) => {
  const values = new Map();
  for (const row of rows) {
    const k = key(row);
    if (!k) continue;
    if (!values.has(k)) values.set(k, []);
    values.get(k).push(row);
  }
  return values;
};
const shingles = tokens => new Set(tokens.slice(4).map((_, i) => tokens.slice(i, i + 5).join(" ")));
function similarity(a, b) {
  let matches = 0;
  for (const entry of a) if (b.has(entry)) matches++;
  return matches / (a.size + b.size - matches || 1);
}
async function testAsset(src) {
  if (!src || src.startsWith("external:") || src.startsWith("/media/")) return;
  if (!assetIndex.has(src)) {
    assetIndex.set(src, (async () => {
      try {
        const path = resolve(pub, "." + decodeURIComponent(src));
        if (!path.startsWith(pub + sep)) throw new Error("Outside public");
        const bytes = await fs.readFile(path);
        const metadata = await sharp(bytes).metadata();
        return { width: metadata.width, height: metadata.height, hash: createHash("sha256").update(bytes).digest("hex") };
      } catch {
        return { error: "unreadable local image" };
      }
    })());
  }
  return assetIndex.get(src);
}
async function check(path) {
  const res = await fetch(new URL(path, url.origin), { redirect: "manual", signal: AbortSignal.timeout(90000) });
  if (!res.ok) return { path, status: res.status };
  const doc = parse(await res.text());
  const main = doc.querySelector("main");
  if (!main) return { path, status: res.status, error: "missing main" };
  const element = main.querySelector(".page-photo-hero-backdrop img,.home-hero-photo img");
  const hero = localPath(element?.getAttribute("src"));
  const photos = main.querySelectorAll('button[aria-haspopup="dialog"] img').map(el => localPath(el.getAttribute("src"))).filter(Boolean);
  await Promise.all([hero, ...photos].map(testAsset));
  const area = main.querySelector(".service-prose.space-y-4");
  const prose = area?.querySelectorAll("p").map(getMarkup).filter(Boolean) || [];
  const h1 = getMarkup(main.querySelector("h1"));
  const heroCopy = getMarkup(main.querySelector(".page-photo-hero-description,.home-hero-desktop-description"));
  const service = Object.keys(mapping).filter(key => path.startsWith("/" + key + "-") && !key.startsWith("city-") && mapping[key].includes("/hero/pages/")).sort((a,b)=>b.length-a.length)[0];
  const heroSection = Boolean(main.querySelector(".page-photo-hero,.home-hero"));
  const brokenGalleryAnchor = Boolean(main.querySelector('a[href="#project-photos"]')) && !main.querySelector("#project-photos");
  const noindex = doc.querySelectorAll('meta[name="robots"],meta[name="googlebot"]').some(m => /\bnoindex\b/i.test(m.getAttribute("content") || ""));
  const role = path.startsWith("/home-remodeling-") ? "city-hub" : service && path.endsWith("-md") ? "geo-service"
    : path.startsWith("/services/") ? "main-service" : "core-page";
  const clean = parse(main.innerHTML);
  for (const element of clean.querySelectorAll("nav,form,script,style,[hidden],.sr-only,[data-service-areas],#homeowner-reviews,#project-photos,dialog")) element.remove();
  for (const section of clean.querySelectorAll("section")) {
    if (/^(homeowner reviews|nearby towns|where we work|credentials and coverage|related services|more for your)/i.test(getMarkup(section.querySelector("h2")))) section.remove();
  }
  const mainProse = clean.querySelectorAll("p,dd").map(getMarkup).filter(p => words(p).length >= 5).join(" ");
  const title = getMarkup(doc.querySelector("title"));
  const description = doc.querySelector('meta[name="description"]')?.getAttribute("content");
  return { path, status: res.status, h1, title, description, role, service, hero, photos, core: [heroCopy, ...prose].join(" "),
    mainProse, heroSection, noindex, brokenGalleryAnchor };
}
(async () => {
  const previous = JSON.parse(await fs.readFile(baseline, "utf8"));
  const paths = previous.pages.filter(p => p.status === 200).map(p => p.p);
  const pages = [];
  let i = 0;
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (i < paths.length) {
      const index = i++;
      const path = paths[index];
      try { pages[index] = await check(path); } catch (e) { pages[index] = { path, error: String(e.message) }; }
      if (index % 45 === 0) console.log(index + "/" + paths.length);
    }
  }));
  const files = Object.fromEntries(await Promise.all([...assetIndex].map(async ([name, p]) => [name, await p])));
  const sharedHero = [...group(pages, p => p.hero)].filter(([, rows]) => rows.length > 1)
    .map(([src, rows]) => ({ src, paths: rows.map(p => p.path) })).sort((a,b)=>b.paths.length-a.paths.length);
  const exactPhotoDuplicates = [...group(Object.entries(files), ([, f]) => f.hash)].filter(([, rows]) => rows.length > 1).map(([, rows]) => rows.map(([p]) => p));
  const geo = pages.filter(p => p.service && p.core && p.path.endsWith("-md"));
  const uniqueness = [...group(geo, p => p.service)].map(([service, rows]) => {
    const sets = rows.map(r => shingles(words(r.core)));
    const pairs = [];
    for (let a = 0; a < sets.length; a++) for (let b = a + 1; b < sets.length; b++) pairs.push({ left: rows[a].path, right: rows[b].path, score: similarity(sets[a], sets[b]) });
    pairs.sort((a,b)=>b.score-a.score);
    return { service, pages: rows.length, above025: pairs.filter(p => p.score > 0.25).length, max: Number((pairs[0]?.score || 0).toFixed(4)),
      nearest: pairs.slice(0, 3), duplicateCore: [...group(rows, p => words(p.core).join(" "))].filter(([, members])=>members.length > 1).map(([, members])=>members.map(p=>p.path)) };
  });
  const bodyIdentities = [...group(pages.filter(p => words(p.mainProse || "").length >= 30), p => words(p.mainProse).join(" "))]
    .filter(([, rows]) => rows.length > 1).map(([, rows]) => rows.map(p => p.path));
  const topByRole = [...group(pages.filter(p => p.mainProse && p.role !== "geo-service"), p => p.role)].map(([role, members]) => {
    const sets = members.map(r => shingles(words(r.mainProse)));
    const pairs = [];
    for (let a = 0; a < sets.length; a++) for (let b = a + 1; b < sets.length; b++) pairs.push({ left: members[a].path, right: members[b].path, score: similarity(sets[a], sets[b]) });
    pairs.sort((a,b)=>b.score-a.score);
    return { role, pages: members.length, max: Number((pairs[0]?.score || 0).toFixed(4)), nearest: pairs.slice(0, 3) };
  });
  const errors = pages.filter(p => p.status !== 200 || p.error);
  const summary = { checked: pages.length, errors, withoutExpectedHero: pages.filter(p => p.heroSection && !p.hero).map(p => p.path),
    brokenGalleryAnchors: pages.filter(p => p.brokenGalleryAnchor).map(p => p.path),
    unreadable: Object.keys(files).filter(p => files[p].error), fileCount: Object.keys(files).length,
    pagesWithGallery: pages.filter(p => p.photos?.length).length, distinctGeoHero: geo.filter(p => p.hero?.startsWith("/images/geo/")).length,
    sharedHero, exactPhotoDuplicates, bodyIdentities, topByRole, uniqueness };
  for (const name of ["title", "description"]) summary[name + "Duplicates"] = [...group(pages.filter(p => !p.noindex), p => p[name])]
      .filter(([, rows]) => rows.length > 1).map(([, rows]) => rows.map(p => p.path));
  const report = { checkedAt: new Date().toISOString(), summary, pages: pages.map(({core, mainProse, ...entry}) => entry), files };
  if (opts["--out"]) await fs.writeFile(opts["--out"], JSON.stringify(report, null, 2), { flag: "wx" });
  console.log(JSON.stringify({ ...summary, sharedHero: sharedHero.map(({src,paths})=>({src,total:paths.length})), uniqueness: uniqueness.map(({nearest,...s})=>s) }, null, 2));
  if (errors.length || summary.withoutExpectedHero.length || summary.brokenGalleryAnchors.length || summary.unreadable.length) process.exitCode = 1;
})().catch(err => {console.error(err); process.exitCode = 1;});
