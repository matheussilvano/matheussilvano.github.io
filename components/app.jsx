import { useSiteState } from "../hooks/use-site-state.js";
import { PortfolioPage } from "./pages/home-page.jsx";
import { CoursesPage } from "./pages/courses-page.jsx";
import { AllProjectsPage } from "./pages/all-projects-page.jsx";
import { ProjectPage } from "./pages/project-page.jsx";
import { CareerPage } from "./pages/career-page.jsx";
import { ArticlesPage, ArticlePage } from "./pages/articles-page.jsx";
import { NotFoundPage } from "./pages/not-found-page.jsx";

// Shared by the browser entry (hydration) and the prerender entry (static HTML).
export function App({ route }) {
  // The home page has one URL per language; the other pages are in Portuguese
  // and switch the interface language in place, following the saved choice.
  const followSavedLanguage = route.page !== "home";
  const { lang, setLang, dark, setDark } = useSiteState(route.lang, { followSavedLanguage });
  const props = { lang, setLang, dark, setDark, route };

  switch (route.page) {
    case "home": return <PortfolioPage {...props} />;
    case "projects": return <AllProjectsPage {...props} />;
    case "project": return <ProjectPage {...props} />;
    case "career": return <CareerPage {...props} />;
    case "courses": return <CoursesPage {...props} />;
    case "articles": return <ArticlesPage {...props} />;
    case "article": return <ArticlePage {...props} />;
    default: return <NotFoundPage {...props} />;
  }
}
