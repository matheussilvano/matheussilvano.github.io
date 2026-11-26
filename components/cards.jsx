import { t, imageSize } from "../data/site-data.js";

  export function getProjectActions(project) {
    if (project.actions && project.actions.length) return project.actions;
    if (project.href && project.btn) {
      return [{ label: project.btn, href: project.href, primary: project.primary }];
    }
    return [];
  }

  export function ProjectCard({ lang, project, headingLevel = 3 }) {
    const actions = getProjectActions(project);
    const Heading = `h${headingLevel}`;
    const url = `/projetos/${project.slug}/`;

    return (
      <article className="card reveal">
        <div className="card-image-container"><img loading="lazy" decoding="async" src={project.image} alt={`Tela do projeto ${project.title}`} className="card-image" {...imageSize(project.image)} /></div>
        <div className="card-content">
          <Heading className="card-title"><a href={url} className="card-title-link">{project.title}</a></Heading>
          <p>{project.desc}</p>
          {project.impact ? <p className="card-impact">{project.impact}</p> : null}
          {project.contrib ? <p className="card-contrib">{project.contrib}</p> : null}
          <div className="tech-stack">{project.stack.map((s) => <span key={`${project.title}-${s}`}>{s}</span>)}</div>
          <div className="card-actions">
            {actions.map((a) => (
              <a key={`${project.title}-${a.label}`} href={a.href} target="_blank" rel="noopener" className={`btn ${a.primary ? "btn-primary" : "btn-secondary"}`}>{a.label}</a>
            ))}
            <a href={url} className="btn btn-secondary">{t(lang, "project_details_button")}</a>
          </div>
        </div>
      </article>
    );
  }

  export function CourseCard({ lang, item }) {
    return (
      <div className="card reveal">
        {item.preview ? <div className="certificate-thumb"><img src={item.preview} alt={`Certificado: ${item.title}`} loading="lazy" decoding="async" /></div> : null}
        <div className="card-content">
          <h4 className="card-title">{item.title}</h4>
          {item.star ? <span className="course-star">{t(lang, "course_star_label")}</span> : null}
          <p><strong>{t(lang, "institution_label")}:</strong> {item.institution}</p>
          <p><strong>{t(lang, "year_label")}:</strong> {item.year}</p>
          <div className="card-actions">
            {item.multiActions ? item.multiActions.map((act) => <a key={act.href} href={act.href} target="_blank" rel="noopener" className="btn btn-primary">{t(lang, act.labelKey)}</a>) : <a href={item.cert} target="_blank" rel="noopener" className="btn btn-primary">{t(lang, "view_certificate_button")}</a>}
          </div>
        </div>
      </div>
    );
  }
