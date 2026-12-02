const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const ts = require("typescript");

process.env.NODE_ENV ??= "production";
const filename = join(__dirname, "uniqueness-audit.ts");
const source = readFileSync(filename, "utf8");
const { outputText } = ts.transpileModule(source, {
  fileName: filename,
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
module._compile(outputText, filename);
