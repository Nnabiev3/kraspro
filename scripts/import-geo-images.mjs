import { execFile } from "node:child_process";
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const [sheet, service, ...cities] = process.argv.slice(2);
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
if (!sheet || !slug.test(service) || cities.length !== 9 || new Set(cities).size !== 9 || cities.some(city => !slug.test(city))) {
  throw new Error("Usage: node scripts/import-geo-images.mjs sheet.png service-slug city1 city2 ... city9");
}

const publicDir = resolve(dirname(fileURLToPath(import.meta.url)), "../public/images/geo");
await mkdir(publicDir, { recursive: true });
const outputs = await Promise.all(cities.map(async (city, index) => {
  const file = join(publicDir, `${service}-${city}.webp`);
  const alternatives = [file, join(publicDir, `${service}-${city}.jpg`)];
  const present = await Promise.all(alternatives.map(name => access(name).then(() => true, () => false)));
  return present.some(Boolean) ? undefined : { index, file };
}));
const missing = outputs.filter(Boolean);
if (!missing.length) process.exit(0);

const browser = process.env.GEO_IMAGE_BROWSER || join(process.env["ProgramFiles(x86)"] || "C:/Program Files (x86)", "Microsoft/Edge/Application/msedge.exe");
const scratchRoot = resolve(tmpdir());
const scratch = await mkdtemp(join(scratchRoot, "kraspro-geo-"));
try {
  const page = join(scratch, "encode.html");
  const indices = missing.map(({ index }) => index);
  const input = (await readFile(sheet)).toString("base64");
  await writeFile(page, `<!doctype html><meta charset="utf-8"><pre id="result"></pre>
    <img hidden onload="crop(this)" src="data:image/png;base64,${input}">
    <script>
      function crop(sheet) {
        const canvas = document.createElement('canvas');
        const width = canvas.width = Math.floor(sheet.naturalWidth / 3) - 6;
        const height = canvas.height = Math.floor(sheet.naturalHeight / 3) - 6;
        const context = canvas.getContext('2d');
        const panels = ${JSON.stringify(indices)}.map(index => {
          const x = Math.floor((index % 3) * sheet.naturalWidth / 3) + 3;
          const y = Math.floor(Math.floor(index / 3) * sheet.naturalHeight / 3) + 3;
          context.drawImage(sheet, x, y, width, height, 0, 0, width, height);
          return canvas.toDataURL('image/webp', 0.88);
        });
        document.querySelector('#result').textContent = JSON.stringify({ width, height, panels });
      }
    </script>`);
  const args = ["--headless", "--disable-gpu", "--no-first-run", "--disable-background-networking", "--disable-component-update",
    "--dump-dom", "--virtual-time-budget=5000", `--user-data-dir=${join(scratch, "profile")}`, pathToFileURL(page).href];
  const { stdout } = await promisify(execFile)(browser, args, { windowsHide: true, timeout: 45000, maxBuffer: 8 * 1024 * 1024 });
  const result = /<pre id="result">([^<]+)<\/pre>/.exec(stdout)?.[1];
  if (!result) throw new Error("Chromium returned no encoded panels. Verify the input PNG and GEO_IMAGE_BROWSER.");
  const { width, height, panels } = JSON.parse(result);
  const prefix = "data:image/webp;base64,";
  if (panels.length !== missing.length || panels.some(panel => !panel.startsWith(prefix))) {
    throw new Error("Chromium did not return valid WebP panels.");
  }
  for (const [i, { file }] of missing.entries()) {
    await writeFile(file, Buffer.from(panels[i].slice(prefix.length), "base64"), { flag: "wx" });
    console.log(`${file} (${width} × ${height})`);
  }
} finally {
  const scratchName = relative(scratchRoot, resolve(scratch));
  if (/^kraspro-geo-[a-zA-Z0-9]+$/.test(scratchName)) {
    await rm(scratch, { recursive: true, force: true, maxRetries: 3 });
  }
}
