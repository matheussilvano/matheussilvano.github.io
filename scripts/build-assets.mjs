// Generates brand icons, the social share image and WebP copies of the photos.
// Run once after changing the logo or an image: `npm run assets`. The output is committed.
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = join(root, "public");
const brand = join(pub, "assets/brand");
const appIcon = readFileSync(join(brand, "app-icon.svg"));
const logoLight = readFileSync(join(brand, "logo-ms-light.svg"));

mkdirSync(brand, { recursive: true });

// Icons
const icons = [
  ["favicon-32.png", 32],
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512]
];
for (const [name, size] of icons) {
  await sharp(appIcon, { density: 1200 }).resize(size, size).png().toFile(join(brand, name));
}

// Social share image (1200x630)
const photo = await sharp(join(pub, "assets/images/profile/matheus-silvano.png"))
  .resize(380, 380)
  .composite([{ input: Buffer.from('<svg width="380" height="380"><circle cx="190" cy="190" r="190"/></svg>'), blend: "dest-in" }])
  .png()
  .toBuffer();

const logoInner = logoLight.toString().replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title[^<]*<\/title>/, "");
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="0.15" cy="0.1" r="0.8">
      <stop offset="0" stop-color="#0ea5e9" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#070b14" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#070b14"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(80 92) scale(1.05)">${logoInner}</g>
  <text x="80" y="300" font-family="DejaVu Sans, Arial, sans-serif" font-size="62" font-weight="700" fill="#f8fafc">Matheus Silvano</text>
  <text x="80" y="356" font-family="DejaVu Sans, Arial, sans-serif" font-size="30" font-weight="700" fill="#38bdf8">Desenvolvedor de IA &amp; Software</text>
  <text x="80" y="404" font-family="DejaVu Sans, Arial, sans-serif" font-size="25" fill="#bfd0e8">Construindo produtos e negócios digitais.</text>
  <text x="80" y="550" font-family="DejaVu Sans Mono, monospace" font-size="26" fill="#95a9c3">matheussilvano.tech</text>
  <circle cx="960" cy="315" r="198" fill="none" stroke="#38bdf8" stroke-width="6" stroke-opacity="0.7"/>
</svg>`;
await sharp(Buffer.from(og))
  .composite([{ input: photo, left: 770, top: 125 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(join(brand, "og-image.jpg"));

// WebP copies of raster images, capped in width
const images = [
  ["assets/images/profile/matheus-silvano.png", 720],
  ["assets/images/projects/cognita.png", 1200],
  ["assets/images/projects/interviewly.png", 1200],
  ["assets/images/projects/moodle-mcp.png", 1200],
  ["assets/images/projects/mooose.png", 1080],
  ["assets/images/projects/promoove.png", 1200],
  ["assets/images/projects/Reconhecimento.jpg", 640],
  ["assets/images/projects/smart-pricing.png", 1200],
  ["assets/images/projects/sua-clinica.jpeg", 800],
  ["assets/images/projects/toxic-content-detector.png", 825],
  ["assets/images/projects/cnpj-extension.jpeg", 1144],
  ["assets/images/projects/fake-data-api.png", 665],
  ["assets/images/recommendations/edson-silva.jpeg", 200],
  ["assets/images/recommendations/junior-matos.jpeg", 200],
  ["assets/images/recommendations/robson-clemente.jpeg", 200]
];
for (const [rel, width] of images) {
  const src = join(pub, rel);
  if (!existsSync(src)) continue;
  const out = src.slice(0, -extname(src).length) + ".webp";
  await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
}

// Responsive copy of the hero photo and small square flags.
await sharp(join(pub, "assets/images/profile/matheus-silvano.png")).resize(480).webp({ quality: 78 }).toFile(join(pub, "assets/images/profile/matheus-silvano-480.webp"));
for (const flag of ["brazil-flag", "uk-flag", "spain-flag"]) {
  await sharp(join(pub, `assets/images/flags/${flag}.png`)).resize(56, 56, { fit: "cover" }).webp({ quality: 85 }).toFile(join(pub, `assets/images/flags/${flag}.webp`));
}

console.log("brand assets and webp images generated");
