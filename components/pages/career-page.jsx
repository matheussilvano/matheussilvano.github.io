import { EXPERIENCE, t } from "../../data/site-data.js";
import { useReveal } from "../../hooks/use-reveal.js";
import { Controls, Footer, PageHero, SiteNav } from "../layout.jsx";
import { ExperienceTimeline } from "../experience-timeline.jsx";
import { RecommendationsList } from "../recommendations.jsx";

export function CareerPage({ lang, setLang, dark, setDark }) {
  useReveal();
  return (
    <>
      <SiteNav lang={lang} current="career" />
      <Controls lang={lang} setLang={setLang} dark={dark} setDark={setDark} />
      <PageHero title={t(lang, "career_page_title")} subtitle={t(lang, "career_page_subtitle")} />

      <main>
        <div className="container">
          <section id="experiencia" className="section" aria-labelledby="experiencia-title">
            <h2 className="section-title" id="experiencia-title">{t(lang, "experience_title")}</h2>
            <ExperienceTimeline items={EXPERIENCE} lang={lang} />
          </section>

          <section id="formacao" className="section" aria-labelledby="formacao-title">
            <h2 className="section-title" id="formacao-title">{t(lang, "education_title")}</h2>
            <div className="education-card">
              <h3>{t(lang, "education_course")}</h3>
              <p>{t(lang, "education_status")}</p>
              <a href="/cursos/" className="btn btn-secondary">{t(lang, "education_courses_link")}</a>
            </div>
          </section>

          <section id="recomendacoes" className="section" aria-labelledby="recomendacoes-title">
            <h2 className="section-title" id="recomendacoes-title">{t(lang, "all_recommendations_title")}</h2>
            <RecommendationsList lang={lang} />
          </section>
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
