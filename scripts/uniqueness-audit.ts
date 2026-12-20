import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";

const requireFromProject = createRequire(join(process.cwd(), "package.json"));
type Element = {
  text: string;
  innerHTML: string;
  remove(): void;
  getAttribute(name: string): string | undefined;
  querySelector(selector: string): Element | null;
  querySelectorAll(selector: string): Element[];
};
type Route = { path: string; service: string };

// Next 14 already bundles an HTML parser. Read the rendered HTML without executing page scripts.
const { parse } = requireFromProject("next/dist/compiled/node-html-parser") as {
  parse(html: string): Element;
};

export function words(value: string) {
  return value.normalize("NFKC").toLowerCase().replace(/\u2019/g, "'")
    .match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu) ?? [];
}

export function shingles(tokens: readonly string[]) {
  return new Set(tokens.slice(4).map((_, index) => tokens.slice(index, index + 5).join(" ")));
}

export function jaccard(first: ReadonlySet<string>, second: ReadonlySet<string>) {
  let intersection = 0;
  for (const shingle of first) if (second.has(shingle)) intersection++;
  const union = first.size + second.size - intersection;
  return union ? intersection / union : 0;
}

const whitespace = (value: string) => value.replace(/\s+/gu, " ").trim();
const visibleText = (element: Element) => whitespace(parse(element.innerHTML.replace(/<\/(?:h[1-6]|p|li|summary|article|section|div|a|blockquote|figcaption|dt|dd)>/gi, "$& ")).text);

function groups<T>(items: readonly T[], key: (item: T) => string) {
  const result = new Map<string, T[]>();
  for (const item of items) {
    const value = key(item);
    const members = result.get(value) ?? [];
    members.push(item);
    result.set(value, members);
  }
  return result;
}

function metadataPattern(value: string, city: string) {
  const name = words(city).join(" ").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return words(value).join(" ").replace(new RegExp(`(?:^|\\s)${name}(?=\\s|$)`, "g"), " {city}").trim();
}

async function main() {
  const source = process.argv[2] === "--source";
  const strict = process.argv.slice(3).find(value => value.startsWith("--strict="))?.slice("--strict=".length);
  const strictServices = new Set(strict?.split(",") ?? []);
  const base = new URL((source ? undefined : process.argv[2]) ?? "http://localhost:3000");
  let routes: Route[] | undefined;
  let load = async (path: string) => {
    const response = await fetch(new URL(path, base));
    if (!response.ok) throw new Error(`${path} returned HTTP ${response.status}`);
    return response.text();
  };
  if (source) {
    // Load the same route and component tree without a server or a webpack build.
    // Source mode verifies release output with repository defaults and no database or network.
    process.env.NEXT_PUBLIC_SITE_URL = requireFromProject("./lib/site-origin.cjs").releaseOrigin;
    delete process.env.KRASPRO_PREVIEW;
    delete process.env.SITE_ENV;
    const ts = requireFromProject("typescript") as typeof import("typescript");
    const Module = requireFromProject("node:module");
    const fs = requireFromProject("node:fs") as typeof import("node:fs");
    const resolveFilename = Module._resolveFilename;
    Module._resolveFilename = function (id: string, ...args: unknown[]) {
      if (id.startsWith("@/")) id = join(process.cwd(), id.slice(2));
      if (id === "server-only") id = "next/dist/compiled/server-only/empty";
      return resolveFilename.call(this, id, ...args);
    };
    for (const extension of [".tsx", ".ts"]) {
      Module._extensions[extension] = (module: { _compile: (code: string, filename: string) => void }, filename: string) => {
        const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
          fileName: filename,
          compilerOptions: { target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
        });
        module._compile(outputText, filename);
      };
    }
    const React = requireFromProject("react") as typeof import("react");
    if (!React.cache) Object.assign(React, { cache: (callback: unknown) => callback });
    const { renderToStaticMarkup } = requireFromProject("react-dom/server") as typeof import("react-dom/server");
    const { getGeoRoutes } = requireFromProject("./data/service-locations.ts") as typeof import("../data/service-locations");
    const { default: GeoPage, generateMetadata } = requireFromProject("./app/(public)/[slug]/page.tsx") as typeof import("../app/(public)/[slug]/page");
    const { default: sitemap } = requireFromProject("./app/sitemap.ts") as typeof import("../app/sitemap");
    const { default: LocalBusinessJsonLd } = requireFromProject("./components/seo/LocalBusinessJsonLd.tsx") as typeof import("../components/seo/LocalBusinessJsonLd");
    const inSitemap = new Set(sitemap().map(item => new URL(item.url).pathname));
    routes = getGeoRoutes().flatMap(route => route.kind === "service" ? [{ path: route.path, service: route.service.slug }] : []);

    async function resolveServerComponents(node: React.ReactNode): Promise<React.ReactNode> {
      if (Array.isArray(node)) return Promise.all(node.map(resolveServerComponents));
      if (!React.isValidElement<{ children?: React.ReactNode }>(node)) return node;
      if (typeof node.type === "function" && node.type.constructor.name === "AsyncFunction") {
        const component = node.type as (props: { children?: React.ReactNode }) => Promise<React.ReactNode>;
        return resolveServerComponents(await component(node.props));
      }
      if (node.props.children === undefined) return node;
      return React.cloneElement(node, undefined, await resolveServerComponents(node.props.children));
    }
    load = async path => {
      const params = Promise.resolve({ slug: path.slice(1) });
      const [tree, metadata] = await Promise.all([GeoPage({ params }), generateMetadata({ params })]);
      const [content, company] = await Promise.all([resolveServerComponents(tree), LocalBusinessJsonLd()]);
      const title = typeof metadata.title === "string" ? metadata.title : "";
      const robots = typeof metadata.robots === "object" && metadata.robots?.index === false ? "noindex" : "";
      return renderToStaticMarkup(React.createElement(React.Fragment, null,
        React.createElement("title", null, title),
        React.createElement("meta", { name: "description", content: metadata.description ?? "" }),
        React.createElement("meta", { name: "robots", content: robots }),
        React.createElement("meta", { property: "og:title", content: typeof metadata.openGraph?.title === "string" ? metadata.openGraph.title : "" }),
        React.createElement("meta", { property: "og:description", content: metadata.openGraph?.description ?? "" }),
        React.createElement("link", { rel: "canonical", href: String(metadata.alternates?.canonical ?? "") }),
        React.createElement("meta", { name: "geo-audit-sitemap", content: String(inSitemap.has(path)) }),
        company,
        React.createElement("main", null, content),
      ));
    };
  }
  if (!routes) {
    const directory = parse(await load("/services"));
    const urls = new Set(directory.querySelectorAll("main a[href]").map(link => link.getAttribute("href") ?? ""));
    const services = [...urls].flatMap(href => href.match(/^\/services\/([a-z-]+)$/)?.[1] ?? []);
    routes = (await Promise.all(services.map(async service => {
      const overview = parse(await load(`/services/${service}`));
      const paths = new Set(overview.querySelectorAll("main a[href]").map(link => link.getAttribute("href") ?? ""));
      return [...paths].filter(path => path.startsWith(`/${service}-`) && path.endsWith("-md"))
        .map(path => ({ path, service }));
    }))).flat();
  }
  const services = groups(routes, route => route.service);
  if (services.size !== 10 || routes.length !== 270 || [...services.values()].some(group => group.length !== 27)) {
    throw new Error(`Expected 10 services with 27 geo routes each, got ${services.size} services and ${routes.length} routes`);
  }
  const serviceByPath = new Map(routes.map(route => [route.path, route.service]));

  async function auditPage({ path, service }: Route) {
    const html = parse(await load(path));
    const main = html.querySelector("main");
    const heading = main?.querySelector("h1");
    const city = main?.querySelector("section p")?.text.split(",")[0].trim();
    if (!main || !heading || !city) throw new Error(`${path} is missing the geo page heading or city`);
    const hero = main.querySelector("section figure img");
    const imageSrc = hero?.getAttribute("src") ?? "";
    const imageUrl = new URL(imageSrc, base);
    const image = imageUrl.pathname === "/_next/image" ? imageUrl.searchParams.get("url") ?? "" : imageSrc;
    const imagePath = new URL(image, base).pathname;
    const photoHash = imagePath.startsWith("/images/") ? await readFile(join("public", imagePath.slice(1)))
      .then(asset => createHash("sha256").update(asset).digest("hex"), () => "") : "";
    const ownImage = [".jpg", ".webp", ".avif"].some(extension => imagePath === `/images/geo${path.slice(0, -3)}${extension}`) && Boolean(photoHash);
    const title = html.querySelector("title")?.text ?? "";
    const description = html.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
    const noindex = /\bnoindex\b/i.test(html.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "");
    const form = main.querySelector("form");
    const serviceSelect = form?.querySelector('select[name="service"][required]');
    const placeholder = serviceSelect?.querySelector('option[selected][disabled][value=""]');
    const sourcePage = form?.querySelector('input[type="hidden"][name="sourcePage"]')?.getAttribute("value");
    const quoteFormMatches = Boolean(
      placeholder?.text === "Select a service"
      && serviceSelect?.querySelector(`option[value="${service}"]`)
      && serviceSelect.querySelector('option[value="other"]')?.text === "Other"
      && ["name", "phone", "email"].every(name => form?.querySelector(`input[name="${name}"][required]`))
      && form?.querySelector('textarea[name="description"][required]')
      && sourcePage === path
      && !form.querySelector('[name="city"], [name="zip"], [name="preferredContact"], [name="consent"], input[type="file"]'),
    );
    const canonical = html.querySelector('link[rel="canonical"]')?.getAttribute("href");
    const links = new Set(main.querySelectorAll("a[href]").map(link => link.getAttribute("href") ?? ""));
    const townSlug = path.slice(service.length + 2, -3);
    const neighboringLinks = [...links].filter(href => href !== path && serviceByPath.get(href) === service);
    const relatedLinks = [...links].filter(href => serviceByPath.has(href) && serviceByPath.get(href) !== service
      && href.endsWith(`-${townSlug}-md`));
    const socialTitle = html.querySelector('meta[property="og:title"]')?.getAttribute("content");
    const socialDescription = html.querySelector('meta[property="og:description"]')?.getAttribute("content");
    const sitemapMember = html.querySelector('meta[name="geo-audit-sitemap"]')?.getAttribute("content");
    const structured = html.querySelectorAll('script[type="application/ld+json"]').map(item => JSON.parse(item.innerHTML));
    const faq = main.querySelectorAll("details").map(item => ({
      question: whitespace(item.querySelector("summary")?.text ?? ""),
      answer: whitespace(item.querySelector("p")?.text ?? ""),
    }));
    const structuredFaq = structured.find(item => item["@type"] === "FAQPage")?.mainEntity ?? [];
    const cityService = structured.find(item => item["@type"] === "Service");
    const businesses = structured.filter(item => item["@type"] === "GeneralContractor");
    const breadcrumb = structured.find(item => item["@type"] === "BreadcrumbList");
    const faqMatches = structuredFaq.length === faq.length && faq.every((item, index) =>
      whitespace(structuredFaq[index].name) === item.question
      && whitespace(structuredFaq[index].acceptedAnswer.text) === item.answer);
    for (const element of main.querySelectorAll("script, style, form, [hidden], [aria-hidden=true], .sr-only")) element.remove();
    // City navigation is identical by design; its actual links are checked separately above.
    const prose = parse(main.innerHTML);
    for (const list of prose.querySelectorAll("[data-service-areas] .service-areas-cities")) list.remove();
    const sections = main.querySelectorAll("section").map(section => ({
      name: whitespace(section.querySelector("h1, h2")?.text ?? "Untitled"),
      text: visibleText(section),
    }));
    return {
      path, service, city, title, description, image, photoHash, sections,
      ownImage, imageAlt: hero?.getAttribute("alt") ?? "", imageWidth: Number(hero?.getAttribute("width")),
      imageHeight: Number(hero?.getAttribute("height")), noindex, faq, faqMatches, quoteFormMatches,
      canonical, socialTitle, socialDescription, sitemapMember,
      neighboringLinks: neighboringLinks.length, relatedLinks: relatedLinks.length,
      genericServiceLink: links.has(`/services/${service}`),
      citySchema: cityService?.areaServed?.name === `${city}, Maryland`
        && businesses.length === 1 && Boolean(businesses[0]["@id"])
        && cityService?.provider?.["@id"] === businesses[0]["@id"]
        && breadcrumb?.itemListElement?.at(-1)?.item === canonical,
      introWords: words(main.querySelector("h1 + p")?.text ?? "").length,
      proseWords: [...new Set(main.querySelectorAll("section p, section dd").map(item => whitespace(item.text)))]
        .reduce((total, item) => total + words(item).length, 0),
      tokens: words(visibleText(prose)),
    };
  }

  const pages = [];
  for (const service of strictServices) if (service !== "all" && !services.has(service)) throw new Error(`Unknown geo service: ${service}`);
  const auditedRoutes = strict && !strictServices.has("all") ? routes.filter(route => strictServices.has(route.service)) : routes;
  for (let offset = 0; offset < auditedRoutes.length; offset += 6) {
    pages.push(...await Promise.all(auditedRoutes.slice(offset, offset + 6).map(auditPage)));
  }
  const report = [];
  const failures = [];
  for (const [service, members] of groups(pages, page => page.service)) {
    const sets = members.map(page => shingles(page.tokens));
    const pairs = members.flatMap((first, i) => members.slice(i + 1).map((second, j) => ({
      first: first.path, second: second.path, score: jaccard(sets[i], sets[i + j + 1]),
    }))).sort((a, b) => b.score - a.score);
    const repeatedSections = [...groups(members.flatMap(page =>
      page.sections.map(section => ({ ...section, path: page.path }))), section => section.text).values()]
      .filter(group => group[0].text && new Set(group.map(section => section.path)).size >= 3)
      .map(group => ({ name: group[0].name, paths: [...new Set(group.map(section => section.path))] }));
    const sharedImages = [...groups(members, page => page.photoHash || page.image).values()]
      .filter(group => group.length > 1 || !group[0].photoHash)
      .map(group => ({ image: group[0].image || "(missing)", paths: group.map(page => page.path) }));
    const metadata = (["title", "description"] as const).flatMap(field => {
      const byCityPattern = groups(members, page => metadataPattern(page[field], page.city));
      const byExactText = groups(members, page => words(page[field]).join(" "));
      const repeated = new Map<string, { field: typeof field; pattern: string; paths: string[] }>();
      for (const [pattern, group] of [...byCityPattern, ...byExactText]) {
        if (group.length > 1 || !group[0][field]) {
          const paths = group.map(page => page.path);
          if (!repeated.has(paths.join(" "))) repeated.set(paths.join(" "), { field, pattern, paths });
        }
      }
      return [...repeated.values()];
    });
    const repeatedFaq = [...groups(members.flatMap(page => page.faq.map(({ question }) => ({ question, page }))),
      ({ question, page }) => metadataPattern(question, page.city)).entries()]
      .filter(([, group]) => new Set(group.map(({ page }) => page.path)).size > 1)
      .map(([question, group]) => ({ question, paths: group.map(({ page }) => page.path) }));
    const missingOwnedPhotos = members.filter(page => !page.ownImage).map(page => page.path);
    report.push({
      service, pages: members.length, noindex: members.filter(page => page.noindex).map(page => page.path),
      average: pairs.reduce((sum, pair) => sum + pair.score, 0) / pairs.length,
      maximum: pairs[0], overThreshold: pairs.filter(pair => pair.score > 0.25).length,
      proseMin: Math.min(...members.map(page => page.proseWords)),
      introRange: [Math.min(...members.map(page => page.introWords)), Math.max(...members.map(page => page.introWords))],
      repeatedSections, sharedImages, missingOwnedPhotos, metadata, repeatedFaq,
    });
    if (strictServices.has(service) || strictServices.has("all")) {
      if (pairs[0].score > 0.25) failures.push(`${pairs[0].first} vs ${pairs[0].second}: 5-shingle Jaccard ${pairs[0].score.toFixed(4)} exceeds 0.25`);
      for (const group of sharedImages) failures.push(`Reused or missing image ${group.image}: ${group.paths.join(", ")}`);
      for (const path of missingOwnedPhotos) failures.push(`${path}: expected an original file under public/images/geo`);
      for (const group of metadata) failures.push(`Repeated ${group.field} "${group.pattern}": ${group.paths.join(", ")}`);
      for (const group of repeatedFaq) failures.push(`Repeated FAQ "${group.question}": ${group.paths.join(", ")}`);
      const imageAlts = groups(members, page => words(page.imageAlt).join(" "));
      for (const group of imageAlts.values()) {
        if (group.length > 1 || !group[0].imageAlt) failures.push(`Duplicated or missing hero alt: ${group.map(page => page.path).join(", ")}`);
      }
      for (const page of members) {
        if (page.faq.length !== 4 || !page.faqMatches) failures.push(`${page.path}: expected 4 visible FAQ entries matching FAQPage JSON-LD`);
        if (!page.quoteFormMatches) failures.push(`${page.path}: incorrect quote form fields or service options`);
        if (!page.canonical || new URL(page.canonical, base).pathname !== page.path) failures.push(`${page.path}: missing or incorrect canonical`);
        if (!page.citySchema) failures.push(`${page.path}: missing city-local Service, provider or breadcrumbs`);
        if (page.socialTitle !== page.title || page.socialDescription !== page.description) failures.push(`${page.path}: Open Graph metadata differs from page metadata`);
        if (!page.imageWidth || !page.imageHeight) failures.push(`${page.path}: hero image dimensions are missing`);
        if (!page.genericServiceLink || page.neighboringLinks < 4 || page.neighboringLinks > 6
            || page.relatedLinks < 3 || page.relatedLinks > 4) {
          failures.push(`${page.path}: expected 4–6 neighboring routes, 3–4 related services and the general service link`);
        }
        if (source && (page.sitemapMember === "true") === page.noindex) failures.push(`${page.path}: sitemap membership disagrees with robots`);
        if (!page.title || page.title.length > 60 || !page.description || page.description.length > 155) failures.push(`${page.path}: metadata must fit 60/155 characters`);
        if (page.introWords < 60 || page.introWords > 90 || page.proseWords < 450) failures.push(`${page.path}: expected 60–90 intro words and at least 450 body words (found ${page.introWords}/${page.proseWords})`);
      }
    }
  }
  if (strict) {
    console.table(report.map(row => ({
      service: row.service, pages: row.pages, mean: row.average.toFixed(4), max: row.maximum.score.toFixed(4),
      noindex: row.noindex.length, ownPhotos: row.pages - row.missingOwnedPhotos.length,
    })));
    if (failures.length) throw new Error(`Geo content audit failed:\n- ${failures.join("\n- ")}`);
  } else console.log(JSON.stringify(report, null, 2));
}

if (process.argv[1] && ["uniqueness-audit.ts", "uniqueness-audit.cjs"].some(name => resolve(process.argv[1]).endsWith(name))) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
