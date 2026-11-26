import { PROJECTS, getProject, t, imageSize } from "../../data/site-data.js";
import { useReveal } from "../../hooks/use-reveal.js";
import { Controls, Footer, SiteNav } from "../layout.jsx";
import { getProjectActions } from "../cards.jsx";

export function ProjectPage({ lang, setLang, dark, setDark, route }) {
  useReveal();
  const project = getProject(route.slug);
  const actions = getProjectActions(project);
  const others = PROJECTS.all.filter((p) => p.slug !== project.slug).slice(0, 6);

  return (
    <>
      <SiteNav lang={lang} current="projects" />
      <Controls lang={lang} setLang={setLang} dark={dark} setDark={setDark} />

      <main className="project-page">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Matheus Silvano</a></li>
              <li><a href="/projetos/">{t(lang, "nav_projects")}</a></li>
              <li aria-current="page">{project.title}</li>
            </ol>
          </nav>

          <article className="project-detail">
            <header className="project-detail-header">
              <h1 className="hero-title">{project.title}</h1>
              <p className="hero-pitch">{project.desc}</p>
              {actions.length ? (
                <div className="hero-buttons">
                  {actions.map((a) => <a key={a.label} href={a.href} target="_blank" rel="noopener" className={`btn ${a.primary ? "btn-primary" : "btn-secondary"}`}>{a.label}</a>)}
                </div>
              ) : null}
            </header>

            <img src={project.image} alt={`Tela do projeto ${project.title}`} className="project-detail-image" fetchPriority="high" {...imageSize(project.image)} />

            <div className="project-detail-body">
              {project.details ? <p className="project-detail-lead">{project.details}</p> : null}
              {project.highlights && project.highlights.length ? (
                <section>
                  <h2>{t(lang, "project_highlights_title")}</h2>
                  <ul className="project-modal-list">{project.highlights.map((item) => <li key={item.slice(0, 40)}>{item}</li>)}</ul>
                </section>
              ) : null}
              {project.impact ? <p className="project-modal-impact">{project.impact}</p> : null}
              {project.contrib ? <p className="project-modal-contrib">{project.contrib}</p> : null}
              <section>
                <h2>{t(lang, "project_stack_title")}</h2>
                <div className="tech-stack">{project.stack.map((s) => <span key={s}>{s}</span>)}</div>
              </section>
            </div>
          </article>

          <section className="section" aria-labelledby="other-projects">
            <h2 className="section-title" id="other-projects">{t(lang, "other_projects_title")}</h2>
            <ul className="related-projects">
              {others.map((p) => (
                <li key={p.slug}>
                  <a href={`/projetos/${p.slug}/`} className="related-project">
                    <img src={p.image} alt="" loading="lazy" decoding="async" {...imageSize(p.image)} />
                    <span>{p.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="card-actions" style={{ justifyContent: "center" }}>
              <a href="/projetos/" className="btn btn-secondary">{t(lang, "back_to_projects_button")}</a>
            </div>
          </section>
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
