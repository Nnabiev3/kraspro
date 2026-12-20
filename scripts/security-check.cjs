// Isolate server code so the checks cannot contact the mail gateway or database.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
function load(file, imports) {
  const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  });
  const result = {};
  const resolve = id => {
    assert(Object.hasOwn(imports, id), "Unexpected import: " + id);
    return imports[id];
  };
  new Function("exports", "require", outputText)(result, resolve);
  return result;
}

async function run() {
  delete process.env.KRASPRO_TRUSTED_IP_HEADER;
  delete process.env.SITE_URL;
  const policy = load("lib/requestPolicy.ts", { "node:net": require("node:net") });
  const quota = load("lib/storage/quoteLimit.ts", {
    "server-only": {}, "node:crypto": require("node:crypto"),
    "./storageDriver": { usesMysql: () => false }, "../requestPolicy": policy,
  });
  const headers = new Headers({ host: "localhost:3485", origin: "http://localhost:3485", "x-real-ip": "192.0.2.1" });
  assert.equal(policy.trustedClientAddress(headers), null);
  assert.equal(policy.acceptsQuoteOrigin(headers), true);
  assert.equal(policy.acceptsQuoteOrigin(new Headers({ "sec-fetch-site": "cross-site" })), false);
  process.env.KRASPRO_TRUSTED_IP_HEADER = "x-real-ip";
  assert.equal(policy.trustedClientAddress(headers), "192.0.2.1");
  const parsed = load("lib/validators.ts", { zod: require("zod") });
  let calls = 0;
  const route = load("app/api/quote/route.ts", {
    "next/server": { NextResponse: Response },
    "@/lib/validators": parsed,
    "@/lib/cms/public": { readServices: async () => [] },
    "@/lib/godaddy-mail": { sendEmail: async () => { calls++; } },
    "@/lib/requestPolicy": policy,
    "@/lib/storage/quoteLimit": quota,
  });
  process.env.CONTACT_FORM_RECIPIENT_EMAIL = "recipient@example.invalid";
  const send = body => route.POST(new Request("http://localhost:3485/api/quote", { method: "POST", headers, body }));
  assert.equal((await send(new FormData())).status, 400);
  const fields = { name: "QA", phone: "2025550100", service: parsed.otherService,
    description: "Test", email: "qa@example.org", company_website: "" };
  const form = new FormData();
  for (const [k,v] of Object.entries(fields)) form.set(k,v);
  assert.equal((await send(form)).status, 200);
  assert.equal((await send(new URLSearchParams(fields))).status, 200);
  assert.equal(calls, 2);
  for (let n = 0; n < 3; n++) assert.equal(await quota.claimQuote(headers), true);
  assert.equal(await quota.claimQuote(headers), false);
  const html = fs.readFileSync("components/forms/QuoteFormFields.tsx", "utf8");
  assert.match(html, /<form[^>]*method="post"[^>]*action="\/api\/quote"/);
  const config = require("../next.config.js");
  assert.equal(config.poweredByHeader, false);
  const rules = await config.headers();
  assert(rules.some(rule => rule.headers.some(header => header.value === "nosniff")));
  console.log("OK: form POST, validation, isolated delivery, ingress, quotas, browser policy");
}
run().catch(error => { console.error(error); process.exitCode = 1; });
