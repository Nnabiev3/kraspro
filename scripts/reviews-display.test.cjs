const assert = require("node:assert/strict");
const test = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const source = path.resolve(__dirname, "../data/reviews.ts");
const mod = new Module(source, module);
mod.filename = source;
mod._compile(ts.transpileModule(fs.readFileSync(source, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText, source);
const { reviews, reviewsForDisplay } = mod.exports;

test("an enabled slider with a legacy empty CMS list falls back to curated reviews", () => {
  assert.ok(reviews.length > 0);
  assert.equal(reviewsForDisplay([], true), reviews);
  assert.equal(reviewsForDisplay(null, true), reviews);
});

test("saved editorial reviews win and an explicitly disabled slider does not fall back", () => {
  const edited = [{ ...reviews[0], text: "Owner-provided content" }];
  assert.equal(reviewsForDisplay(edited, true), edited);
  assert.equal(reviewsForDisplay(edited, false), edited);
  assert.deepEqual(reviewsForDisplay([], false), []);
});
