// Runs after `vite build`: writes a fully rendered HTML file for every route, plus
// 404.html, redirect pages for old addresses, sitemap.xml and robots.txt.
// Search engines get the complete content without running JavaScript; the browser
// then hydrates the same markup with React.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const server = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const { SITE_URL, HTML_LANG, HOME_PATH, LANGS } = await import(pathToFileURL(join(root, "data/site-config.js")).href);
const { PROJECTS, imageSize } = await import(pathToFileURL(join(root, "data/site-data.js")).href);

const template = readFileSync(join(dist, "index.html"), "utf8");
for (const marker of ["<!--app-head-->", "<!--app-html-->", '<html lang="pt-BR">']) {
  if (!template.includes(marker)) throw new Error(`index.html template is missing ${marker}`);
}

function renderPage(route) {
  return template
    .replace('<html lang="pt-BR">', `<html lang="${HTML_LANG[route.lang]}">`)
    .replace("<!--app-head-->", server.buildHead(route))
    .replace("<!--app-html-->", server.render(route));
}

function write(path, content) {
  const file = path.endsWith(".html") || path.endsWith(".xml") || path.endsWith(".txt") ? join(dist, path) : join(dist, path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

const routes = server.getRoutes();
for (const route of routes) write(route.path, renderPage(route));
write("/404.html", renderPage(server.NOT_FOUND_ROUTE));

for (const [from, to] of Object.entries(server.LEGACY_REDIRECTS)) {
  write(from, `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Página movida | Matheus Silvano</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${SITE_URL}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head>
<body><p>Esta página mudou para <a href="${to}">${SITE_URL}${to}</a>.</p></body>
</html>
`);
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const priority = { home: "1.0", projects: "0.8", career: "0.8", project: "0.7", courses: "0.6", articles: "0.7", article: "0.6" };
const homeAlternates = [
  ...LANGS.map((lang) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[lang]}" href="${SITE_URL}${HOME_PATH[lang]}"/>`),
  `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/"/>`
].join("\n");

const urls = routes.map((route) => {
  const lines = [`    <loc>${SITE_URL}${route.path}</loc>`, `    <lastmod>${today}</lastmod>`, `    <priority>${priority[route.page] || "0.5"}</priority>`];
  if (route.page === "home") {
    lines.push(homeAlternates, `    <image:image><image:loc>${SITE_URL}/assets/images/profile/matheus-silvano.webp</image:loc></image:image>`);
  }
  if (route.page === "project") {
    const project = PROJECTS.all.find((p) => p.slug === route.slug);
    if (imageSize(project.image).width) lines.push(`    <image:image><image:loc>${SITE_URL}${project.image}</image:loc></image:image>`);
  }
  return `  <url>\n${lines.join("\n")}\n  </url>`;
});

write("/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`);

write("/robots.txt", `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages + 404, ${Object.keys(server.LEGACY_REDIRECTS).length} redirects, sitemap.xml, robots.txt`);
