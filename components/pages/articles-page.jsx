import { t } from "../../data/site-data.js";
import { ARTICLES } from "../../data/articles.js";
import { Controls, Footer, PageHero, SiteNav } from "../layout.jsx";

function formatDate(date, lang) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString(lang === "pt" ? "pt-BR" : lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function ArticlesPage({ lang, setLang, dark, setDark }) {
  const sorted = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <SiteNav lang={lang} current="articles" />
      <Controls lang={lang} setLang={setLang} dark={dark} setDark={setDark} />
      <PageHero title={t(lang, "articles_page_title")} subtitle={t(lang, "articles_page_subtitle")} />
      <main>
        <div className="container">
          <ul className="article-list">
            {sorted.map((article) => (
              <li key={article.slug}>
                <a href={`/artigos/${article.slug}/`}>
                  <h2>{article.title}</h2>
                  <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
                  <p>{article.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function ArticlePage({ lang, setLang, dark, setDark, route }) {
  const article = ARTICLES.find((a) => a.slug === route.slug);
  return (
    <>
      <SiteNav lang={lang} current="articles" />
      <Controls lang={lang} setLang={setLang} dark={dark} setDark={setDark} />
      <main className="article-page">
        <article className="container article-body">
          <h1 className="hero-title">{article.title}</h1>
          <p className="article-meta">Matheus Silvano · <time dateTime={article.date}>{formatDate(article.date, lang)}</time></p>
          {article.paragraphs.map((text) => <p key={text.slice(0, 40)}>{text}</p>)}
        </article>
      </main>
      <Footer lang={lang} />
    </>
  );
}
