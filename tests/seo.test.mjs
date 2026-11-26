// SEO checks over the built site. Run `npm run build` first (or `npm test`, which builds).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const SITE = "https://matheussilvano.tech";

assert.ok(existsSync(join(dist, "index.html")), "dist/ not found: run `npm run build` first");

function htmlFiles(dir = dist) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return name === "assets" ? [] : htmlFiles(full);
    return name.endsWith(".html") ? [full] : [];
  });
}

const read = (file) => readFileSync(file, "utf8");
const pagePath = (file) => "/" + file.slice(dist.length).replace(/index\.html$/, "");
const redirects = new Set(["/cursos.html", "/all-projects.html"]);
const pages = htmlFiles().filter((f) => !redirects.has(pagePath(f)) && pagePath(f) !== "/404.html");
const one = (html, re) => (html.match(re) || [])[1];

test("every page has a unique title and description of sensible length", () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const file of pages) {
    const html = read(file);
    const title = one(html, /<title>([^<]+)<\/title>/);
    const description = one(html, /<meta name="description" content="([^"]+)"/);
    assert.ok(title && title.includes("Matheus Silvano"), `${pagePath(file)}: title must include the name`);
    assert.ok(title.length <= 70, `${pagePath(file)}: title too long (${title.length})`);
    assert.ok(description && description.length >= 70 && description.length <= 175, `${pagePath(file)}: description length ${description?.length}`);
    assert.ok(!titles.has(title), `duplicate title: ${title}`);
    assert.ok(!descriptions.has(description), `duplicate description on ${pagePath(file)}`);
    titles.add(title);
    descriptions.add(description);
  }
});

test("canonical URLs use the official domain and match the file path", () => {
  for (const file of pages) {
    const canonical = one(read(file), /<link rel="canonical" href="([^"]+)"/);
    assert.equal(canonical, SITE + pagePath(file), pagePath(file));
  }
});

test("every page is prerendered with exactly one h1 and real content", () => {
  for (const file of pages) {
    const html = read(file);
    const h1s = html.match(/<h1[\s>]/g) || [];
    assert.equal(h1s.length, 1, `${pagePath(file)}: ${h1s.length} h1`);
    const body = one(html, /<div id="app-root">([\s\S]*)<\/body>/) || "";
    assert.ok(body.replace(/<[^>]+>/g, "").trim().length > 200, `${pagePath(file)}: app root is empty`);
  }
});

test("Open Graph and Twitter tags are present", () => {
  for (const file of pages) {
    const html = read(file);
    for (const tag of ['property="og:title"', 'property="og:description"', 'property="og:image"', 'property="og:url"', 'name="twitter:card"', 'name="twitter:image"']) {
      assert.ok(html.includes(tag), `${pagePath(file)}: missing ${tag}`);
    }
    assert.ok(one(html, /property="og:image" content="([^"]+)"/).startsWith(SITE), `${pagePath(file)}: og:image must be absolute`);
  }
});

test("home has Person, WebSite and ProfilePage JSON-LD with sameAs profiles", () => {
  for (const path of ["index.html", "en/index.html", "es/index.html"]) {
    const html = read(join(dist, path));
    const data = JSON.parse(one(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/));
    const types = data["@graph"].map((n) => n["@type"]);
    assert.deepEqual(types.sort(), ["Person", "ProfilePage", "WebSite"]);
    const person = data["@graph"].find((n) => n["@type"] === "Person");
    assert.equal(person.name, "Matheus Silvano");
    for (const profile of ["https://github.com/matheussilvano", "https://www.linkedin.com/in/matheussilvano/", "https://www.instagram.com/matheussilvano.tech/"]) {
      assert.ok(person.sameAs.includes(profile), `sameAs missing ${profile}`);
    }
  }
});

test("all JSON-LD blocks are valid JSON", () => {
  for (const file of pages) {
    const block = one(read(file), /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(block, `${pagePath(file)}: no JSON-LD`);
    assert.doesNotThrow(() => JSON.parse(block), pagePath(file));
  }
});

test("home pages declare hreflang alternates for pt-BR, en, es and x-default", () => {
  const html = read(join(dist, "index.html"));
  for (const lang of ["pt-BR", "en", "es", "x-default"]) assert.ok(html.includes(`hreflang="${lang}"`), lang);
  assert.ok(read(join(dist, "en/index.html")).startsWith('<!DOCTYPE html>\n<html lang="en">'));
});

test("sitemap lists every indexable page and robots.txt points to it", () => {
  const sitemap = read(join(dist, "sitemap.xml"));
  for (const file of pages) assert.ok(sitemap.includes(`<loc>${SITE}${pagePath(file)}</loc>`), `sitemap missing ${pagePath(file)}`);
  const robots = read(join(dist, "robots.txt"));
  assert.match(robots, /Allow: \//);
  assert.ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`));
});

test("CNAME points to the custom domain", () => {
  assert.equal(read(join(dist, "CNAME")).trim(), "matheussilvano.tech");
});

test("404 page is not indexable and legacy URLs redirect", () => {
  assert.ok(read(join(dist, "404.html")).includes('content="noindex, follow"'));
  assert.ok(read(join(dist, "cursos.html")).includes('url=/cursos/'));
  assert.ok(read(join(dist, "all-projects.html")).includes('url=/projetos/'));
});

test("no references to old domains", () => {
  for (const file of htmlFiles()) {
    const html = read(file);
    assert.ok(!html.includes("matheussilvano.dev"), `${pagePath(file)} mentions matheussilvano.dev`);
    assert.ok(!html.includes("matheussilvano.github.io"), `${pagePath(file)} mentions github.io`);
  }
});

test("images have alt text and local images have dimensions", () => {
  for (const file of pages) {
    for (const img of read(file).match(/<img [^>]+>/g) || []) {
      assert.ok(/ alt="/.test(img), `${pagePath(file)}: img without alt: ${img.slice(0, 90)}`);
      if (/src="\/assets\/images\//.test(img)) assert.ok(/ width="\d+"/.test(img) && / height="\d+"/.test(img), `${pagePath(file)}: img without size: ${img.slice(0, 90)}`);
    }
  }
});

test("internal links point to files that exist", () => {
  for (const file of pages) {
    for (const [, href] of read(file).matchAll(/href="(\/[^"#?]*)/g)) {
      const target = href.endsWith("/") ? join(dist, href, "index.html") : join(dist, href);
      assert.ok(existsSync(target), `${pagePath(file)} links to missing ${href}`);
    }
  }
});

test("external links opened in a new tab use rel=noopener", () => {
  for (const file of pages) {
    for (const a of read(file).match(/<a [^>]*target="_blank"[^>]*>/g) || []) {
      assert.match(a, /rel="[^"]*noopener/, `${pagePath(file)}: ${a.slice(0, 90)}`);
    }
  }
});
