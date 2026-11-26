import { useState } from "react";
import { RECOMMENDATIONS, t, imageSize } from "../data/site-data.js";
import { Icon } from "./icons.jsx";

function localized(rec, lang) {
  const translated = lang !== "pt" && rec.i18n && rec.i18n[lang];
  return { rec: { ...rec, ...(translated || {}) }, translated: Boolean(translated) };
}

function RecommendationCard({ lang, item }) {
  const { rec, translated } = localized(item, lang);
  return (
    <figure className="carousel-card active">
      <img src={rec.image} alt={`Foto de ${rec.name}`} className="carousel-avatar" loading="lazy" {...imageSize(rec.image)} />
      <figcaption>
        <h3>{rec.name}</h3>
        <p className="role">{rec.role}</p>
      </figcaption>
      <blockquote className="text">"{rec.text}"</blockquote>
      {translated ? <p className="rec-translated">{t(lang, "rec_translated")}</p> : null}
      <p className="recommendation-source">
        <span>{t(lang, "recommendation_source_prefix")}</span>
        <a href={rec.sourceUrl} target="_blank" rel="noopener" className="linkedin-source-link" aria-label={t(lang, "linkedin_source_label")} title={t(lang, "linkedin_source_label")}>
          <Icon name="linkedin" />
          <span className="sr-text">LinkedIn</span>
        </a>
      </p>
    </figure>
  );
}

export function RecommendationsCarousel({ lang }) {
  const [index, setIndex] = useState(0);
  const total = RECOMMENDATIONS.length;
  return (
    <div className="carousel-container reveal">
      <div className="carousel-track" aria-live="polite">
        <RecommendationCard lang={lang} item={RECOMMENDATIONS[index]} />
      </div>
      <div className="carousel-buttons">
        <button type="button" className="carousel-button prev" aria-label={t(lang, "rec_prev")} onClick={() => setIndex((i) => (i - 1 + total) % total)}>&#10094;</button>
        <button type="button" className="carousel-button next" aria-label={t(lang, "rec_next")} onClick={() => setIndex((i) => (i + 1) % total)}>&#10095;</button>
      </div>
    </div>
  );
}

// Full list, for the career page.
export function RecommendationsList({ lang }) {
  return (
    <div className="recommendations-list">
      {RECOMMENDATIONS.map((item) => <div className="carousel-container" key={item.name}><RecommendationCard lang={lang} item={item} /></div>)}
    </div>
  );
}
