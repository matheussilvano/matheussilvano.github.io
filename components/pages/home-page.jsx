import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ASSETS, PROJECTS, EXPERIENCE, RESULTS, t, imageSize } from "../../data/site-data.js";
import { CLIENTS, CONTACT, HTML_LANG, PROFILES } from "../../data/site-config.js";
import { useReveal } from "../../hooks/use-reveal.js";
import { useCardTilt } from "../../hooks/use-card-tilt.js";
import { Footer, MobileCtaBar, NavBar, ScrollArrow } from "../layout.jsx";
import openSource from "../../data/open-source.json";
import { ExperienceTimeline } from "../experience-timeline.jsx";
import { RecommendationsCarousel } from "../recommendations.jsx";
import { Icon } from "../icons.jsx";

const LANG_COLORS = { Rust: "#dea584", Python: "#3572a5", JavaScript: "#f1e05a", TypeScript: "#3178c6", Go: "#00add8", Java: "#b07219", "C++": "#f34b7d", C: "#555555", Ruby: "#701516", Shell: "#89e051", HTML: "#e34c26", CSS: "#563d7c" };
const OS_VISIBLE = 6;
const SECTION_IDS = ["results", "about", "projects", "opensource", "experience", "recommendations", "contact"];

function OpenSourceCard({ o, reveal, lang = "pt" }) {
  return (
    <li className={reveal ? "os-card reveal" : "os-card"}>
      <a href={o.url} target="_blank" rel="noopener">
        <div className="os-head">
          <img src={o.avatar} alt="" width="44" height="44" loading="lazy" className="os-avatar" />
          <div>
            <span className="os-owner">{o.owner}</span>
            <h3 className="os-name">{o.repo.split("/")[1]}</h3>
          </div>
          <Icon name="external" className="icon os-open" />
        </div>
        <p className="os-desc">{o.description || "\u00a0"}</p>
        <div className="os-meta">
          {o.language ? <span className="os-lang"><span className="os-dot" style={{ background: LANG_COLORS[o.language] || "var(--brand)" }}></span>{o.language}</span> : <span></span>}
          {o.stars ? <span className="os-stars"><Icon name="star" /> {o.stars.toLocaleString(HTML_LANG[lang] || "pt-BR")}</span> : null}
        </div>
      </a>
    </li>
  );
}

function OpenSourceModal({ lang, projects, open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="project-modal-overlay" role="dialog" aria-modal="true" aria-label={t(lang, "os_title")} onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <article className="project-modal os-modal">
        <button className="project-modal-close" type="button" onClick={onClose} aria-label={t(lang, "close_button")}>{t(lang, "close_button")}</button>
        <h2 className="os-modal-title">{t(lang, "os_title")} ({projects.length})</h2>
        <ul className="os-grid">
          {projects.map((o) => <OpenSourceCard o={o} lang={lang} key={o.repo} />)}
        </ul>
      </article>
    </div>,
    document.body
  );
}


function getHeaderOffset() {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const varName = isMobile ? "--header-clearance-mobile" : "--header-clearance";
  return (parseFloat(getComputedStyle(document.documentElement).getPropertyValue(varName)) || 132) + 12;
}

function ClientLogos({ lang }) {
  return (
    <div className="clients">
      <h2 id="clients-title" className="clients-title">{t(lang, "hero_side_title")}</h2>
      <ul className="clients-list">
        {CLIENTS.map((client) => (
          <li key={client.name} className="client-logo">
            <img src={client.logo} alt="" width={client.width} height={client.height} className={client.invertInDark ? "invert-dark" : ""} loading="lazy" decoding="async" />
            <span>{client.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PortfolioPage({ lang, setLang, dark, setDark }) {
  useReveal();
  useCardTilt();
  const [activeSection, setActiveSection] = useState("results");
  const [showAllOpenSource, setShowAllOpenSource] = useState(false);
  const navItems = SECTION_IDS.map((id) => ({ id, href: `#${id}`, label: t(lang, `nav_${id}`) }));

  const navigateToSection = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
    setActiveSection(id);
    window.scrollTo({ top, behavior: "smooth" });
    if (window.history && window.history.replaceState) window.history.replaceState(null, "", `#${id}`);
  };

  useEffect(() => {
    const activeLink = document.querySelector(".top-nav .nav-links a.active");
    if (activeLink && window.matchMedia("(min-width: 769px) and (max-width: 1100px)").matches) {
      activeLink.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }, [activeSection]);

  useEffect(() => {
    const sectionNodes = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sectionNodes.length) return undefined;
    let rafId = 0;
    let ticking = false;

    const update = () => {
      const anchorLine = window.scrollY + getHeaderOffset() + 8;
      let next = SECTION_IDS[0];
      sectionNodes.forEach((section) => { if (anchorLine >= section.offsetTop) next = section.id; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) next = SECTION_IDS[SECTION_IDS.length - 1];
      setActiveSection((prev) => (prev === next ? prev : next));
    };
    const queue = () => {
      if (ticking) return;
      ticking = true;
      rafId = window.requestAnimationFrame(() => { update(); ticking = false; });
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <NavBar
        lang={lang} setLang={setLang} dark={dark} setDark={setDark} langLinks
        items={navItems}
        active={activeSection}
        onNavigate={(event, item) => navigateToSection(event, item.id)}
        brandHref="#top"
        onBrand={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
      />

      <header className="hero" id="top">
        <div className="hero-bg-orb hero-bg-orb-a" aria-hidden="true"></div>
        <div className="hero-bg-orb hero-bg-orb-b" aria-hidden="true"></div>

        <div className="hero-content">
          <div className="hero-layout">
            <div className="hero-copy">
              <img src={ASSETS.profileSmall} alt="" className="hero-avatar" width="480" height="480" fetchPriority="high" />
              <p className="hero-kicker">{t(lang, "hero_kicker")}</p>
              <h1 className="hero-title">Matheus Silvano</h1>
              <p className="hero-subtitle">{t(lang, "hero_subtitle")}</p>
              <p className="hero-pitch">{t(lang, "hero_pitch")}</p>
              <div className="hero-buttons">
                <a href="#contact" className="btn btn-primary" onClick={(event) => navigateToSection(event, "contact")}>{t(lang, "contact_cta")}</a>
                <a href="#results" className="btn btn-secondary" onClick={(event) => navigateToSection(event, "results")}>{t(lang, "see_results_button")}</a>
              </div>
              <ul className="hero-social">
                <li><a href={PROFILES.instagram} target="_blank" rel="noopener me" aria-label="Instagram"><Icon name="instagram" /><span>Instagram</span></a></li>
                <li><a href={PROFILES.linkedin} target="_blank" rel="noopener me" aria-label="LinkedIn"><Icon name="linkedin" /><span>LinkedIn</span></a></li>
                <li><a href={PROFILES.github} target="_blank" rel="noopener me" aria-label="GitHub"><Icon name="github" /><span>GitHub</span></a></li>
                <li><a href={lang === "en" ? ASSETS.cvEn : ASSETS.cvPt} download aria-label={t(lang, "download_cv_button")}><Icon name="download" /><span>{t(lang, "download_cv_button")}</span></a></li>
              </ul>
            </div>
            <aside className="hero-side" aria-labelledby="clients-title">
              <img src={ASSETS.profile} srcSet={`${ASSETS.profileSmall} 480w, ${ASSETS.profile} 720w`} sizes="360px" alt="Matheus Silvano palestrando com um microfone" className="hero-photo" width="720" height="720" fetchPriority="high" />
              <ClientLogos lang={lang} />
              <p className="hero-side-note">{t(lang, "hero_side_note")}</p>
            </aside>
          </div>
        </div>
        <ScrollArrow href="#results" label={t(lang, "nav_results")} prompt={t(lang, "next_section_label")} />
      </header>

      <main>
        <section id="results" className="section results-section" aria-labelledby="results-title">
          <div className="container">
            <h2 className="section-title reveal" id="results-title">{t(lang, "results_title")}</h2>
            <p className="contact-subtitle reveal">{t(lang, "results_subtitle")}</p>
            <ul className="results-grid">
              {RESULTS.map((r) => (
                <li className="result-card reveal" key={r.value}>
                  <strong className="result-value">{(r.valueI18n && r.valueI18n[lang]) || r.value}</strong>
                  <span className="result-label">{r.label[lang] || r.label.pt}</span>
                  <span className="result-source">{r.source}</span>
                </li>
              ))}
              <li className="result-card reveal">
                <strong className="result-value">{openSource.length}</strong>
                <span className="result-label">{lang === "en" ? "open source projects with merged pull requests" : lang === "es" ? "proyectos open source con pull requests aceptados" : "projetos open source com pull requests aceitos"}</span>
                <span className="result-source">GitHub</span>
              </li>
            </ul>
            <div className="mobile-clients"><ClientLogos lang={lang} /></div>
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <div className="container about-content about-content-text">
            <div className="about-text-container">
              <h2 className="section-title reveal" id="about-title">{t(lang, "about_me_title")}</h2>
              <p className="reveal">{t(lang, "about_me_p1")}</p>
              <p className="reveal">{t(lang, "about_me_p2")}</p>
            </div>
          </div>
        </section>

        <div className="container">
          <section id="projects" className="section">
            <h2 className="section-title reveal">{t(lang, "projects_title")}</h2>
            <div className="featured-projects reveal">
              <h3>{t(lang, "featured_projects_title")}</h3>
              <div className="featured-grid">
                {PROJECTS.featured.map((p) => (
                  <article className="featured-card card reveal" key={p.title}>
                    <img src={p.image} alt={`Tela do projeto ${p.title}`} className="featured-image" loading="lazy" decoding="async" {...imageSize(p.image)} />
                    <h4><a href={`/projetos/${p.slug}/`} className="card-title-link">{p.title}</a></h4>
                    <p>{p.desc}</p>
                    <div className="card-actions">
                      <a href={p.href} target="_blank" rel="noopener" className={`btn ${p.primary ? "btn-primary" : "btn-secondary"}`}>{p.btn}</a>
                      <a href={`/projetos/${p.slug}/`} className="btn btn-secondary">{t(lang, "project_details_button")}</a>
                    </div>
                  </article>
                ))}
              </div>
              <div className="card-actions" style={{ justifyContent: "center" }}>
                <a href="/projetos/" className="btn btn-primary">{t(lang, "view_all_projects_button")}</a>
              </div>
            </div>
          </section>

          <section id="opensource" className="section">
            <h2 className="section-title reveal">{t(lang, "os_title")}</h2>
            <p className="contact-subtitle reveal">{t(lang, "os_intro")}</p>
            <ul className="os-grid">
              {openSource.slice(0, OS_VISIBLE).map((o) => <OpenSourceCard o={o} lang={lang} reveal key={o.repo} />)}
            </ul>
            {openSource.length > OS_VISIBLE ? (
              <div className="card-actions os-section-more" style={{ justifyContent: "center" }}>
                <button className="btn btn-secondary" type="button" onClick={() => setShowAllOpenSource(true)}>{t(lang, "os_view_all")} ({openSource.length})</button>
              </div>
            ) : null}
            <OpenSourceModal lang={lang} projects={openSource} open={showAllOpenSource} onClose={() => setShowAllOpenSource(false)} />
          </section>

          <section id="experience" className="section">
            <h2 className="section-title reveal">{t(lang, "experience_title")}</h2>
            <ExperienceTimeline items={EXPERIENCE} lang={lang} compact />
            <div className="card-actions" style={{ justifyContent: "center", marginTop: "2rem" }}>
              <a href="/trajetoria/" className="btn btn-secondary">{t(lang, "career_link_button")}</a>
            </div>
          </section>

          <section id="recommendations" className="section">
            <h2 className="section-title reveal">{t(lang, "recommendations_title")}</h2>
            <RecommendationsCarousel lang={lang} />
          </section>

          <section id="contact" className="section">
            <h2 className="section-title reveal">{t(lang, "contact_title")}</h2>
            <p className="contact-subtitle reveal">{t(lang, "contact_subtitle")}</p>
            <div className="contact-links">
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="contact-item contact-item-primary reveal"><Icon name="whatsapp" /><span>{t(lang, "whatsapp_cta")}</span></a>
              <a href={`mailto:${CONTACT.email}`} className="contact-item reveal"><Icon name="envelope" /><span>{CONTACT.email}</span></a>
              <a href={PROFILES.instagram} target="_blank" rel="noopener me" className="contact-item reveal"><Icon name="instagram" /><span>{CONTACT.instagramHandle}</span></a>
              <a href={PROFILES.linkedin} target="_blank" rel="noopener me" className="contact-item reveal"><Icon name="linkedin" /><span>LinkedIn</span></a>
              <a href={PROFILES.github} target="_blank" rel="noopener me" className="contact-item reveal"><Icon name="github" /><span>{CONTACT.githubHandle}</span></a>
            </div>
          </section>
        </div>
      </main>

      <button className="contact-fab" type="button" aria-label={t(lang, "contact_fab_label")} onClick={() => window.open(`mailto:${CONTACT.email}`, "_self")}>
        <Icon name="paperPlane" />
      </button>
      <MobileCtaBar lang={lang} />

      <Footer lang={lang} />
    </>
  );
}
