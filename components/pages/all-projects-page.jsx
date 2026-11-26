import { PROJECTS, t } from "../../data/site-data.js";
import { useReveal } from "../../hooks/use-reveal.js";
import { useCardTilt } from "../../hooks/use-card-tilt.js";
import { Controls, Footer, PageHero, SiteNav } from "../layout.jsx";
import { ProjectCard } from "../cards.jsx";

// All projects on one crawlable page, grouped by area. Each card links to its own page.
export function AllProjectsPage({ lang, setLang, dark, setDark }) {
  useReveal();
  useCardTilt();
  const groups = [
    { id: "ia", label: t(lang, "projects_ia_title"), items: PROJECTS.ai },
    { id: "outros", label: t(lang, "projects_other_title"), items: [...PROJECTS.backend, ...PROJECTS.tools] }
  ];

  return (
    <>
      <SiteNav lang={lang} current="projects" />
      <Controls lang={lang} setLang={setLang} dark={dark} setDark={setDark} />
      <PageHero title={t(lang, "all_projects_page_title")} subtitle={t(lang, "all_projects_page_subtitle")} />

      <main>
        <div className="container">
          {groups.map((group) => (
            <section id={group.id} className="section" key={group.id} aria-labelledby={`${group.id}-title`}>
              <h2 className="section-title reveal" id={`${group.id}-title`}>{group.label}</h2>
              <div className="project-feed-grid">
                {group.items.map((project) => <ProjectCard key={project.slug} lang={lang} project={project} />)}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
