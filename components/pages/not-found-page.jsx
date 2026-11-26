import { t } from "../../data/site-data.js";
import { Controls, Footer, PageHero, SiteNav } from "../layout.jsx";

export function NotFoundPage({ lang, setLang, dark, setDark }) {
  return (
    <>
      <SiteNav lang={lang} />
      <Controls lang={lang} setLang={setLang} dark={dark} setDark={setDark} />
      <PageHero title={t(lang, "not_found_title")} subtitle={t(lang, "not_found_text")}>
        <a href="/" className="btn btn-primary">{t(lang, "back_to_portfolio_button")}</a>
        <a href="/projetos/" className="btn btn-secondary">{t(lang, "nav_projects")}</a>
      </PageHero>
      <Footer lang={lang} />
    </>
  );
}
