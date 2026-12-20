const assert = require("node:assert/strict");
const test = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const source = path.resolve(__dirname, "../data/projects.ts");
const mod = new Module(source, module);
mod.filename = source;
mod._compile(ts.transpileModule(fs.readFileSync(source, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText, source);
const { servicePhotos, archivePortfolio, curatedServicePortfolio, visibleProjectPhotos, isSharedServicePortfolio } = mod.exports;

test("gallery only displays real, distinct paths, not the hero twice", () => {
  const values = [
    { src: "cover.webp" }, { src: "one.webp" }, { src: "one.webp" },
    { src: "two.webp", isPlaceholder: true }, { src: "" }, { src: "three.webp" },
  ];
  assert.deepEqual(visibleProjectPhotos(values, "cover.webp"), [values[1], values[5]]);
});

test("curation updates exact seeded data but not editorial changes", () => {
  const deck = servicePhotos["deck-building"];
  assert.equal(curatedServicePortfolio(deck, "deck-building").length, 5);
  assert.equal(curatedServicePortfolio(deck, "deck-building")[0].src, archivePortfolio.deckFinish.src);
  const window = servicePhotos["window-door-renewal"];
  assert.equal(curatedServicePortfolio(window, "window-door-renewal")[0].src, archivePortfolio.stoneFacade.src);
  const changed = [{ ...deck[0], title: "Owner-provided title" }, ...deck.slice(1)];
  assert.equal(curatedServicePortfolio(changed, "deck-building"), changed);
  assert.equal(isSharedServicePortfolio(changed, "deck-building"), false);
  assert.ok(isSharedServicePortfolio(deck, "deck-building"));
  const bathroom = servicePhotos["bathroom-remodeling"].map(photo => ({...photo, alt: photo.alt + ". Bathroom Remodeling reference for Baltimore, MD."}));
  assert.ok(isSharedServicePortfolio(bathroom, "bathroom-remodeling", "Baltimore"));
  assert.equal(isSharedServicePortfolio(bathroom, "bathroom-remodeling", "Towson"), false);
});
