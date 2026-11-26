import { PROJECTS } from "./site-data.js";
import { ARTICLES } from "./articles.js";

// Every indexable URL of the site. The prerender script writes one HTML file per route
// and the client router uses the same table to pick the page from the pathname.
export function getRoutes() {
  return [
    { path: "/", page: "home", lang: "pt" },
    { path: "/en/", page: "home", lang: "en" },
    { path: "/es/", page: "home", lang: "es" },
    { path: "/projetos/", page: "projects", lang: "pt" },
    ...PROJECTS.all.map((project) => ({ path: `/projetos/${project.slug}/`, page: "project", lang: "pt", slug: project.slug })),
    { path: "/trajetoria/", page: "career", lang: "pt" },
    { path: "/cursos/", page: "courses", lang: "pt" },
    ...(ARTICLES.length
      ? [
          { path: "/artigos/", page: "articles", lang: "pt" },
          ...ARTICLES.map((article) => ({ path: `/artigos/${article.slug}/`, page: "article", lang: "pt", slug: article.slug }))
        ]
      : [])
  ];
}

export const NOT_FOUND_ROUTE = { path: "/404.html", page: "not-found", lang: "pt" };

// Old addresses that now live somewhere else (kept working with a redirect page).
export const LEGACY_REDIRECTS = {
  "/cursos.html": "/cursos/",
  "/all-projects.html": "/projetos/"
};

export function matchRoute(pathname) {
  const path = pathname.endsWith("/") || pathname.endsWith(".html") ? pathname : `${pathname}/`;
  return getRoutes().find((route) => route.path === path) || NOT_FOUND_ROUTE;
}
