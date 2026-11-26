import { EXPERIENCE, PROJECTS, getProject } from "../data/site-data.js";
import { ARTICLES } from "../data/articles.js";
import { HOME_PATH, HTML_LANG, LANGS, OG_LOCALE, PERSON, PROFILES, SITE_URL, absoluteUrl } from "../data/site-config.js";

const OG_IMAGE = { url: absoluteUrl("/assets/brand/og-image.jpg"), width: 1200, height: 630, alt: "Matheus Silvano, desenvolvedor de IA e software" };

const HOME_META = {
  pt: {
    title: "Matheus Silvano | Desenvolvedor de IA & Software",
    description: "Matheus Silvano é desenvolvedor de IA e software. Constrói produtos digitais com inteligência artificial e já entregou projetos para Fonte, Smart Pricing e AllVet.",
    jobTitle: "Desenvolvedor de IA & Software"
  },
  en: {
    title: "Matheus Silvano | AI & Software Developer",
    description: "Matheus Silvano is an AI and software developer. He builds digital products with artificial intelligence and has delivered projects for Fonte, Smart Pricing and AllVet.",
    jobTitle: "AI & Software Developer"
  },
  es: {
    title: "Matheus Silvano | Desarrollador de IA y Software",
    description: "Matheus Silvano es desarrollador de IA y software. Construye productos digitales con inteligencia artificial y ha entregado proyectos para Fonte, Smart Pricing y AllVet.",
    jobTitle: "Desarrollador de IA y Software"
  }
};

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function clip(text, max = 158) {
  const clean = String(text).replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function person(lang = "pt") {
  const current = EXPERIENCE.find((e) => e.current);
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON.name,
    alternateName: PERSON.alternateName,
    url: `${SITE_URL}/`,
    image: absoluteUrl(PERSON.image),
    jobTitle: HOME_META[lang].jobTitle,
    description: HOME_META[lang].description,
    worksFor: current ? { "@type": "Organization", name: current.company } : undefined,
    affiliation: { "@type": "CollegeOrUniversity", name: PERSON.university },
    address: { "@type": "PostalAddress", addressLocality: PERSON.locality, addressRegion: PERSON.region, addressCountry: PERSON.country },
    knowsAbout: PERSON.knowsAbout,
    sameAs: [PROFILES.github, PROFILES.linkedin, PROFILES.instagram]
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: "Matheus Silvano",
    alternateName: "matheussilvano.tech",
    inLanguage: ["pt-BR", "en", "es"],
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID }
  };
}

function breadcrumbs(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: absoluteUrl(path) }))
  };
}

function pageMeta(route) {
  switch (route.page) {
    case "home": {
      const meta = HOME_META[route.lang];
      const url = absoluteUrl(route.path);
      return {
        ...meta,
        type: "profile",
        jsonLd: [
          website(),
          person(route.lang),
          {
            "@type": "ProfilePage",
            "@id": `${url}#profilepage`,
            url,
            name: meta.title,
            description: meta.description,
            inLanguage: HTML_LANG[route.lang],
            isPartOf: { "@id": WEBSITE_ID },
            mainEntity: { "@id": PERSON_ID },
            about: { "@id": PERSON_ID },
            primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(PERSON.image) },
            dateModified: new Date().toISOString().slice(0, 10)
          }
        ]
      };
    }
    case "projects":
      return {
        title: "Projetos de IA e software | Matheus Silvano",
        description: clip(`Projetos de Matheus Silvano em inteligência artificial, LLMs, agentes, APIs e produtos digitais: ${PROJECTS.all.slice(0, 5).map((p) => p.title).join(", ")} e outros.`),
        jsonLd: [
          {
            "@type": "CollectionPage",
            "@id": `${absoluteUrl(route.path)}#page`,
            url: absoluteUrl(route.path),
            name: "Projetos de Matheus Silvano",
            inLanguage: "pt-BR",
            isPartOf: { "@id": WEBSITE_ID },
            author: { "@id": PERSON_ID },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: PROJECTS.all.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/projetos/${p.slug}/`), name: p.title }))
            }
          },
          breadcrumbs([["Matheus Silvano", "/"], ["Projetos", "/projetos/"]])
        ]
      };
    case "project": {
      const project = getProject(route.slug);
      return {
        title: `${project.title} | Projeto de Matheus Silvano`,
        description: clip(project.desc.length < 110 && project.details ? `${project.desc} ${project.details}` : project.desc),
        image: { url: absoluteUrl(project.image), alt: `Tela do projeto ${project.title}` },
        type: "article",
        jsonLd: [
          {
            "@type": "CreativeWork",
            "@id": `${absoluteUrl(route.path)}#project`,
            name: project.title,
            description: clip(`${project.desc} ${project.details || ""}`, 300),
            url: absoluteUrl(route.path),
            image: absoluteUrl(project.image),
            keywords: project.stack.join(", "),
            inLanguage: "pt-BR",
            creator: { "@id": PERSON_ID },
            isPartOf: { "@id": WEBSITE_ID },
            sameAs: (project.actions || []).map((a) => a.href).filter((href) => href.startsWith("http"))
          },
          breadcrumbs([["Matheus Silvano", "/"], ["Projetos", "/projetos/"], [project.title, route.path]])
        ]
      };
    }
    case "career":
      return {
        title: "Trajetória profissional | Matheus Silvano",
        description: clip(`Trajetória de Matheus Silvano: ${EXPERIENCE.map((e) => e.company).filter((c, i, all) => all.indexOf(c) === i).join(", ")}. Formação em Sistemas de Informação na UFSC e recomendações profissionais.`),
        jsonLd: [
          { "@type": "AboutPage", url: absoluteUrl(route.path), name: "Trajetória profissional de Matheus Silvano", inLanguage: "pt-BR", isPartOf: { "@id": WEBSITE_ID }, about: { "@id": PERSON_ID } },
          breadcrumbs([["Matheus Silvano", "/"], ["Trajetória", "/trajetoria/"]])
        ]
      };
    case "courses":
      return {
        title: "Cursos e certificações | Matheus Silvano",
        description: "Cursos e certificações de Matheus Silvano em inteligência artificial, machine learning, Python, bancos de dados, DevOps e segurança da informação.",
        jsonLd: [
          { "@type": "CollectionPage", url: absoluteUrl(route.path), name: "Cursos e certificações de Matheus Silvano", inLanguage: "pt-BR", isPartOf: { "@id": WEBSITE_ID }, about: { "@id": PERSON_ID } },
          breadcrumbs([["Matheus Silvano", "/"], ["Cursos", "/cursos/"]])
        ]
      };
    case "articles":
      return {
        title: "Artigos | Matheus Silvano",
        description: "Artigos de Matheus Silvano sobre inteligência artificial, produtos digitais e desenvolvimento de software.",
        jsonLd: [
          { "@type": "Blog", url: absoluteUrl(route.path), name: "Artigos de Matheus Silvano", inLanguage: "pt-BR", author: { "@id": PERSON_ID }, isPartOf: { "@id": WEBSITE_ID } },
          breadcrumbs([["Matheus Silvano", "/"], ["Artigos", "/artigos/"]])
        ]
      };
    case "article": {
      const article = ARTICLES.find((a) => a.slug === route.slug);
      return {
        title: `${article.title} | Matheus Silvano`,
        description: clip(article.description),
        type: "article",
        jsonLd: [
          { "@type": "BlogPosting", headline: article.title, description: article.description, datePublished: article.date, url: absoluteUrl(route.path), inLanguage: "pt-BR", author: { "@id": PERSON_ID }, publisher: { "@id": PERSON_ID }, image: OG_IMAGE.url },
          breadcrumbs([["Matheus Silvano", "/"], ["Artigos", "/artigos/"], [article.title, route.path]])
        ]
      };
    }
    default:
      return { title: "Página não encontrada | Matheus Silvano", description: "Esta página não existe.", noindex: true, jsonLd: [] };
  }
}

// Returns the HTML that goes inside <head> for one route.
export function buildHead(route) {
  const meta = pageMeta(route);
  const url = absoluteUrl(route.path);
  const image = { ...OG_IMAGE, ...(meta.image || {}) };
  const isHome = route.page === "home";
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}">`,
    `<meta name="author" content="Matheus Silvano">`,
    meta.noindex
      ? `<meta name="robots" content="noindex, follow">`
      : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`
  ];

  if (!meta.noindex) {
    tags.push(`<link rel="canonical" href="${url}">`);
    if (isHome) {
      for (const lang of LANGS) tags.push(`<link rel="alternate" hreflang="${HTML_LANG[lang]}" href="${absoluteUrl(HOME_PATH[lang])}">`);
      tags.push(`<link rel="alternate" hreflang="x-default" href="${absoluteUrl("/")}">`);
    }
  }

  tags.push(
    `<meta property="og:site_name" content="Matheus Silvano">`,
    `<meta property="og:type" content="${meta.type || "website"}">`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}">`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${OG_LOCALE[route.lang]}">`,
    ...(isHome ? LANGS.filter((l) => l !== route.lang).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}">`) : []),
    `<meta property="og:image" content="${image.url}">`,
    ...(meta.image ? [] : [`<meta property="og:image:width" content="${image.width}">`, `<meta property="og:image:height" content="${image.height}">`]),
    `<meta property="og:image:alt" content="${escapeHtml(image.alt)}">`,
    ...(meta.type === "profile" ? [`<meta property="profile:first_name" content="Matheus">`, `<meta property="profile:last_name" content="Silvano">`] : []),
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}">`,
    `<meta name="twitter:image" content="${image.url}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(image.alt)}">`
  );

  if (meta.jsonLd.length) {
    const graph = { "@context": "https://schema.org", "@graph": meta.jsonLd };
    // "<" is escaped so no string in the data can close the script tag.
    tags.push(`<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`);
  }

  return tags.join("\n    ");
}

