// Read-only audit of editorial fields used by GEO service pages, without MySQL.
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");
const resolver = Module._resolveFilename;
Module._resolveFilename = function (id, ...args) {
  return resolver.call(this, id.startsWith("@/") ? path.join(root, id.slice(2)) : id, ...args);
};
Module._extensions[".ts"] = (mod, filename) => {
  mod._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    fileName: filename,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText, filename);
};
const { getGeoRoutes } = require("../data/service-locations.ts");
const { geoServiceDefaults } = require("../lib/cms/pages.ts");
const services = new Map();
for (const route of getGeoRoutes()) {
  if (route.kind !== "service") continue;
  const { entry, location, service } = route;
  const data = geoServiceDefaults(entry, location, service);
  const city = new RegExp("\\b" + location.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi");
  const editorial = [data.introduction, ...data.paragraphs, ...data.checklist,
    ...data.faqs.flatMap(({question,answer}) => [question,answer]),
    ...(data.process || []).flatMap(({title,description}) => [title,description]),
    ...(data.examples || []).map(x => x.description), data.localHomes,
    ...(data.localNotes || []).map(x => x.description)].filter(x => typeof x === "string").join(" ");
  const tokens = editorial.replace(city,"").toLowerCase().match(/[a-z0-9]+/g) || [];
  const set = new Set(tokens.slice(4).map((_, i) => tokens.slice(i, i + 5).join(" ")));
  if (!services.has(service.slug)) services.set(service.slug, []);
  services.get(service.slug).push([route.path,set]);
}
const rows = [];
for (const [service, pages] of services) {
  let total=0, pairs=0, max=0, nearest;
  for (let a=0;a<pages.length;a++) for (let b=a+1;b<pages.length;b++) {
    const [left,A] = pages[a], [right,B] = pages[b];
    let both=0; for (const shingle of A) if (B.has(shingle)) both++;
    const score = both/(A.size+B.size-both || 1);
    total += score; pairs++;
    if (score > max) {max=score; nearest=[left,right];}
  }
  rows.push({service,pages:pages.length,pairs,meanPercent:+(100*total/pairs).toFixed(3),
    maxPercent:+(100*max).toFixed(3),nearest});
}
console.log(JSON.stringify(rows, null, 2));
if (rows.length !== 10 || rows.some(row => row.pages !== 27)) process.exitCode = 1;
