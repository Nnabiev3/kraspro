import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { readFile, writeFile, access } from "node:fs/promises";
import { createServer } from "node:http";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const credentialFile = process.argv[2];
if (!credentialFile || !process.argv[1] || import.meta.url !== pathToFileURL(resolve(process.argv[1])).href) {
  console.error('Usage: node scripts/connect-google-reviews.mjs "<Google Desktop OAuth client JSON path>"');
  process.exitCode = 1;
} else {
  try {
    await connect(credentialFile);
  } catch (e) {
    console.error("Google setup did not finish: " + (e instanceof SetupError ? e.message : "check the file and local connection."));
    process.exitCode = 1;
  }
}

function SetupError(message) { this.message = message; }

async function connect(filename) {
  const config = ".env.google-reviews.local";
  if (await access(config).then(() => true, () => false)) throw new SetupError("a local config already exists and was not overwritten.");
  const client = JSON.parse(await readFile(filename, "utf8")).installed;
  if (!client || !/^[\w.-]+\.apps\.googleusercontent\.com$/.test(client.client_id ?? "")
    || !/^[\w.-]+$/.test(client.client_secret ?? "")) {
    throw new SetupError("use the Desktop app OAuth client JSON from the approved Google Cloud project.");
  }
  const token = await authorize(client);
  const targetPlace = "ChIJu4UHzk0PyIkRGC68_v7UHoA";
  const accounts = await list("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", "accounts", token.access_token);
  const hits = [];
  for (const account of accounts) {
    if (!/^accounts\/\d+$/.test(account.name ?? "")) continue;
    const url = new URL("https://mybusinessbusinessinformation.googleapis.com/v1/" + account.name + "/locations");
    url.searchParams.set("readMask", "name,metadata");
    const locations = await list(url, "locations", token.access_token);
    for (const location of locations) {
      if (location.metadata?.placeId === targetPlace && /^locations\/\d+$/.test(location.name ?? "")) {
        hits.push([account.name.slice(9), location.name.slice(10)]);
      }
    }
  }
  if (!hits.length) throw new SetupError("KrasPro was not found by its Google Place ID. Verify the signed-in Chrome account manages the right profile.");
  let permitted;
  for (const [a, l] of hits) {
    const response = await request("https://mybusiness.googleapis.com/v4/accounts/" + a + "/locations/" + l + "/reviews?pageSize=1", token.access_token);
    if (response.ok) { permitted = [a, l]; break; }
    if (![403,404].includes(response.status)) throw new SetupError("review access returned HTTP " + response.status + ".");
  }
  if (!permitted) throw new SetupError("the profile matched, but Google did not permit reading reviews. Check project approval and profile permissions.");
  const values = {
    GBP_CLIENT_ID: client.client_id,
    GBP_CLIENT_SECRET: client.client_secret,
    GBP_REFRESH_TOKEN: token.refresh_token,
    GBP_ACCOUNT_ID: permitted[0],
    GBP_LOCATION_ID: permitted[1],
  };
  if (Object.values(values).some(v => !v || /[\r\n"]/.test(v))) throw new SetupError("unexpected credential format.");
  await writeFile(config, Object.entries(values).map(([k,v])=>k+"="+JSON.stringify(v)).join("\n")+"\n", { flag:"wx", mode:0o600 });
  console.log("KrasPro Google reviews connected. Open http://127.0.0.1:3485/review-preview . No credentials were printed.");
}

function request(url, token) {
  return fetch(url, { headers:{ Authorization:"Bearer "+token }, signal:AbortSignal.timeout(10000) });
}

async function list(endpoint, field, token) {
  const url = new URL(endpoint);
  const result = [];
  for (let i=0;i<20;i++) {
    const r = await request(url, token);
    if (!r.ok) throw new SetupError(field + " lookup returned HTTP " + r.status + ". Check that the corresponding Business Profile API is enabled and approved.");
    const body = await r.json();
    result.push(...(body[field] ?? []));
    if (!body.nextPageToken) return result;
    url.searchParams.set("pageToken",body.nextPageToken);
  }
  throw new SetupError("Google profile lookup exceeded the page limit.");
}

async function authorize(client) {
  const verifier=randomBytes(48).toString("base64url");
  const expected=Buffer.from(randomBytes(32).toString("base64url"));
  let finish;
  const codeResult = new Promise(r=>{finish=r;});
  let redirect;
  const server=createServer((req,res)=>{
    const u=new URL(req.url ?? "/",redirect);
    const received=Buffer.from(u.searchParams.get("state") ?? "");
    const valid=u.pathname==="/oauth/google" && expected.length===received.length && timingSafeEqual(expected,received);
    const code=valid ? u.searchParams.get("code") : null;
    res.writeHead(valid ? 200 : 400,{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store","Referrer-Policy":"no-referrer"});
    res.end(code ? "Google authorization received. Return to the local terminal." : "Authorization not completed.");
    if (valid) finish(code);
  });
  const timer=setTimeout(()=>finish(null),300000);
  let code;
  try {
    await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok);});
    redirect="http://127.0.0.1:"+server.address().port+"/oauth/google";
    const url=new URL("https://accounts.google.com/o/oauth2/v2/auth");
    url.search=new URLSearchParams({
      client_id:client.client_id,redirect_uri:redirect,response_type:"code",
      scope:"https://www.googleapis.com/auth/business.manage",access_type:"offline",
      prompt:"consent select_account",state:expected.toString(),
      code_challenge:createHash("sha256").update(verifier).digest("base64url"),
      code_challenge_method:"S256",
    }).toString();
    console.log("Open this link in the Chrome profile that manages KrasPro, then approve access:\n"+url.href);
    code=await codeResult;
  } finally {clearTimeout(timer);server.close();}
  if (!code) throw new SetupError("Google consent was refused or expired.");
  const r=await fetch("https://oauth2.googleapis.com/token",{
    method:"POST",signal:AbortSignal.timeout(10000),
    body:new URLSearchParams({client_id:client.client_id,client_secret:client.client_secret,code,
      redirect_uri:redirect,code_verifier:verifier,grant_type:"authorization_code"}),
  });
  if(!r.ok) throw new SetupError("OAuth exchange returned HTTP "+r.status+".");
  const token=await r.json();
  if(!token.access_token||!token.refresh_token) throw new SetupError("Google did not return an offline refresh token.");
  return token;
}
