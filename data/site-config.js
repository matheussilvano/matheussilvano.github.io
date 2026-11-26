// Single source of truth for the domain, profiles and identity used by pages, SEO tags and the sitemap.
export const SITE_URL = "https://matheussilvano.tech";

export const PROFILES = {
  github: "https://github.com/matheussilvano",
  linkedin: "https://www.linkedin.com/in/matheussilvano/",
  instagram: "https://www.instagram.com/matheussilvano.tech/"
};

export const CONTACT = {
  email: "matheussilvano2005@gmail.com",
  whatsapp: "https://wa.me/5548998584035",
  whatsappLabel: "(48) 99858-4035",
  instagramHandle: "@matheussilvano.tech",
  githubHandle: "@matheussilvano"
};

export const PERSON = {
  name: "Matheus Silvano",
  alternateName: "Matheus Silvano Pereira",
  image: "/assets/images/profile/matheus-silvano.webp",
  locality: "Florianópolis",
  region: "SC",
  country: "BR",
  worksFor: "Dígitro Tecnologia",
  university: "Universidade Federal de Santa Catarina (UFSC)",
  knowsAbout: [
    "Inteligência artificial",
    "Large Language Models",
    "Agentes de IA",
    "Model Context Protocol",
    "Desenvolvimento de software",
    "Produtos digitais",
    "Python",
    "FastAPI",
    "React",
    "Open source"
  ]
};

// Companies that hired Matheus for work, shown with their logos (no claims beyond that).
export const CLIENTS = [
  { name: "Fonte", logo: "/assets/clients/fonte.webp", width: 314, height: 160, invertInDark: true },
  { name: "Smart Pricing", logo: "/assets/clients/smart-pricing.webp", width: 240, height: 240 },
  { name: "AllVet", logo: "/assets/clients/allvet.webp", width: 240, height: 240 }
];

export const LANGS = ["pt", "en", "es"];
export const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };
export const OG_LOCALE = { pt: "pt_BR", en: "en_US", es: "es_ES" };
export const HOME_PATH = { pt: "/", en: "/en/", es: "/es/" };

export function absoluteUrl(path) {
  return `${SITE_URL}${path}`;
}

export function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
