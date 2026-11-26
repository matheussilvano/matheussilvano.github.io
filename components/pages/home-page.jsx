import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ASSETS, TECH_ICONS, PROJECTS, EXPERIENCE, RECOMMENDATIONS, t, imageSize } from "../../data/site-data.js";
import { CLIENTS, CONTACT, HTML_LANG, PROFILES } from "../../data/site-config.js";
import { useReveal } from "../../hooks/use-reveal.js";
import { useCardTilt } from "../../hooks/use-card-tilt.js";
import { Controls, Footer, ScrollArrow } from "../layout.jsx";
import openSource from "../../data/open-source.json";
import { ExperienceTimeline } from "../experience-timeline.jsx";
import { RecommendationsCarousel } from "../recommendations.jsx";
import { Icon, LogoMark } from "../icons.jsx";
  const LANG_COLORS = { Rust: "#dea584", Python: "#3572a5", JavaScript: "#f1e05a", TypeScript: "#3178c6", Go: "#00add8", Java: "#b07219", "C++": "#f34b7d", C: "#555555", Ruby: "#701516", Shell: "#89e051", HTML: "#e34c26", CSS: "#563d7c" };
  const TECH_HIGHLIGHTS = [
    "PostgreSQL",
    "Scikit-learn",
    "TensorFlow",
    "LangChain",
    "machine learning",
    "deep learning",
    "processamento de linguagem natural",
    "natural language processing",
    "procesamiento de lenguaje natural",
    "visão computacional",
    "computer vision",
    "visión por computador",
    "FastAPI",
    "Django",
    "Python",
    "Docker",
    "PyTorch",
    "OpenCV",
    "pandas",
    "NumPy",
    "spaCy",
    "DevOps",
    "Oracle",
    "Git"
  ];
  const TECH_HIGHLIGHT_MAP = new Set(TECH_HIGHLIGHTS.map((item) => item.toLowerCase()));
  const OS_VISIBLE = 6;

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

  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const TECH_HIGHLIGHT_REGEX = new RegExp(`(${TECH_HIGHLIGHTS.map(escapeRegExp).join("|")})`, "gi");

  function highlightTechText(text) {
    return text.split(TECH_HIGHLIGHT_REGEX).map((chunk, index) => {
      if (!TECH_HIGHLIGHT_MAP.has(chunk.toLowerCase())) return chunk;
      return <strong key={`tech-highlight-${index}`} className="tech-emphasis">{chunk}</strong>;
    });
  }

  export function PortfolioPage({ lang, setLang, dark, setDark }) {
    useReveal();
    useCardTilt();
    const [activeSection, setActiveSection] = useState("about");
    const [showAllOpenSource, setShowAllOpenSource] = useState(false);
    const sectionIds = ["about", "tech", "projects", "opensource", "experience", "recommendations", "contact"];
    const navItems = [
      { id: "about", label: t(lang, "nav_about") },
      { id: "tech", label: t(lang, "nav_tech") },
      { id: "projects", label: t(lang, "nav_projects") },
      { id: "opensource", label: t(lang, "nav_opensource") },
      { id: "experience", label: t(lang, "nav_experience") },
      { id: "recommendations", label: t(lang, "nav_recommendations") },
      { id: "contact", label: t(lang, "nav_contact") }
    ];

    const getHeaderOffset = () => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      const varName = isMobile ? "--header-clearance-mobile" : "--header-clearance";
      return (parseFloat(getComputedStyle(document.documentElement).getPropertyValue(varName)) || 132) + 12;
    };

    const navigateToSection = (event, id) => {
      event.preventDefault();
      const target = document.getElementById(id);
      if (!target) return;

      const offset = getHeaderOffset();
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      setActiveSection(id);

      window.scrollTo({ top, behavior: "smooth" });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", `#${id}`);
      }
    };

    useEffect(() => {
      const activeLink = document.querySelector(".top-nav a.active");
      if (activeLink && window.matchMedia("(max-width: 768px)").matches) {
        activeLink.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      }
    }, [activeSection]);

    useEffect(() => {
      const sectionNodes = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      if (!sectionNodes.length) return undefined;

      let rafId = 0;
      let ticking = false;

      const updateActiveSectionFromScroll = () => {
        const anchorLine = window.scrollY + getHeaderOffset() + 8;
        let nextActive = sectionIds[0];

        sectionNodes.forEach((section) => {
          if (anchorLine >= section.offsetTop) {
            nextActive = section.id;
          }
        });

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
          nextActive = sectionIds[sectionIds.length - 1];
        }

        setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
      };

      const queueScrollUpdate = () => {
        if (ticking) return;
        ticking = true;
        rafId = window.requestAnimationFrame(() => {
          updateActiveSectionFromScroll();
          ticking = false;
        });
      };

      const syncFromHash = () => {
        const hashSection = window.location.hash.replace("#", "").trim();
        if (hashSection && sectionIds.includes(hashSection)) {
          setActiveSection(hashSection);
        } else {
          updateActiveSectionFromScroll();
        }
      };

      syncFromHash();
      window.addEventListener("scroll", queueScrollUpdate, { passive: true });
      window.addEventListener("resize", queueScrollUpdate);
      window.addEventListener("hashchange", syncFromHash);

      return () => {
        window.removeEventListener("scroll", queueScrollUpdate);
        window.removeEventListener("resize", queueScrollUpdate);
        window.removeEventListener("hashchange", syncFromHash);
        if (rafId) {
          window.cancelAnimationFrame(rafId);
        }
      };
    }, []);

    return (
      <>
        <nav className="top-nav" aria-label={t(lang, "menu_label")}>
          <ul>
            <li><a href="#top" className="nav-brand" aria-label="Matheus Silvano" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}><LogoMark /></a></li>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={activeSection === item.id ? "active" : ""} onClick={(event) => navigateToSection(event, item.id)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Controls lang={lang} setLang={setLang} dark={dark} setDark={setDark} langLinks />

        <header className="hero" id="top">
          <div className="hero-bg-orb hero-bg-orb-a" aria-hidden="true"></div>
          <div className="hero-bg-orb hero-bg-orb-b" aria-hidden="true"></div>

          <div className="hero-content">
            <div className="hero-layout">
              <div className="hero-copy">
                <p className="hero-kicker">{t(lang, "hero_kicker")}</p>
                <h1 className="hero-title">Matheus Silvano</h1>
                <p className="hero-subtitle">{t(lang, "hero_subtitle")}</p>
                <p className="hero-pitch">{t(lang, "hero_pitch")}</p>
                <div className="hero-buttons">
                  <a href="#contact" className="btn btn-primary" onClick={(event) => navigateToSection(event, "contact")}>{t(lang, "contact_cta")}</a>
                  <a href={PROFILES.instagram} target="_blank" rel="noopener me" className="btn btn-secondary"><Icon name="instagram" /> Instagram</a>
                  <a href={PROFILES.linkedin} target="_blank" rel="noopener me" className="btn btn-secondary"><Icon name="linkedin" /> LinkedIn</a>
                  <a href={PROFILES.github} target="_blank" rel="noopener me" className="btn btn-secondary"><Icon name="github" /> GitHub</a>
                  <a href={lang === "en" ? ASSETS.cvEn : ASSETS.cvPt} download className="btn btn-secondary"><Icon name="download" /> {t(lang, "download_cv_button")}</a>
                </div>
              </div>
              <aside className="hero-side" aria-labelledby="clients-title">
                <img src={ASSETS.profile} srcSet={`${ASSETS.profileSmall} 480w, ${ASSETS.profile} 720w`} sizes="(max-width: 768px) 92vw, 360px" alt="Matheus Silvano palestrando com um microfone" className="hero-photo" width="720" height="720" fetchPriority="high" />
                <div className="clients">
                  <h2 id="clients-title" className="clients-title">{t(lang, "hero_side_title")}</h2>
                  <ul className="clients-list">
                    {CLIENTS.map((name) => <li key={name} className="client-mark">{name}</li>)}
                  </ul>
                </div>
                <p className="hero-side-note">{t(lang, "hero_side_note")}</p>
              </aside>
            </div>
          </div>
          <ScrollArrow href="#about" label={t(lang, "nav_about")} prompt={t(lang, "next_section_label")} />
        </header>

        <main>
          <section id="about" className="section section-fullpage">
            <div className="container about-content about-content-text">
              <div className="about-text-container">
                <h2 className="section-title reveal">{t(lang, "about_me_title")}</h2>
                <p className="reveal">{t(lang, "about_me_p1")}</p>
                <p className="reveal">{t(lang, "about_me_p2")}</p>
              </div>
            </div>
            <ScrollArrow href="#tech" label={t(lang, "nav_tech")} inline prompt={t(lang, "next_section_label")} />
          </section>

          <section id="tech" className="section">
            <div className="container">
              <h2 className="section-title reveal">{t(lang, "tech_title")}</h2>
              <div className="tech-carousel-container reveal"><div className="tech-carousel-slider"><div className="tech-slide-track">{TECH_ICONS.concat(TECH_ICONS).map((i, idx) => <div key={`${i.alt}-${idx}`} className="tech-slide" aria-hidden={idx >= TECH_ICONS.length ? "true" : undefined}><img src={i.src} alt={idx >= TECH_ICONS.length ? "" : i.alt} width="56" height="56" loading="lazy" decoding="async" /></div>)}</div></div></div>
              <div className="tech-description-card reveal">
                <p className="tech-description">{highlightTechText(t(lang, "tech_description"))}</p>
              </div>
            </div>
            <ScrollArrow href="#projects" label={t(lang, "nav_projects")} inline prompt={t(lang, "next_section_label")} />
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
                        {p.github && p.github !== p.href ? <a href={p.github} target="_blank" rel="noopener" className="btn btn-secondary">{t(lang, "github_button")}</a> : null}
                        <a href={`/projetos/${p.slug}/`} className="btn btn-secondary">{t(lang, "project_details_button")}</a>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="card-actions" style={{ justifyContent: "center" }}>
                  <a href="/projetos/" className="btn btn-primary">{t(lang, "view_all_projects_button")}</a>
                </div>
              </div>
              <ScrollArrow href="#opensource" label={t(lang, "nav_opensource")} inline prompt={t(lang, "next_section_label")} />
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
              <ScrollArrow href="#experience" label={t(lang, "nav_experience")} inline prompt={t(lang, "next_section_label")} />
            </section>

            <section id="experience" className="section">
              <h2 className="section-title reveal">{t(lang, "experience_title")}</h2>
              <ExperienceTimeline items={EXPERIENCE} lang={lang} />
              <div className="card-actions" style={{ justifyContent: "center", marginTop: "2rem" }}>
                <a href="/trajetoria/" className="btn btn-secondary">{t(lang, "career_link_button")}</a>
              </div>
              <ScrollArrow href="#recommendations" label={t(lang, "nav_recommendations")} inline prompt={t(lang, "next_section_label")} />
            </section>

            <section id="recommendations" className="section">
              <h2 className="section-title reveal">{t(lang, "recommendations_title")}</h2>
              <RecommendationsCarousel lang={lang} />
              <ScrollArrow href="#contact" label={t(lang, "nav_contact")} inline prompt={t(lang, "next_section_label")} />
            </section>

            <section id="contact" className="section">
              <h2 className="section-title reveal">{t(lang, "contact_title")}</h2>
              <p className="contact-subtitle reveal">{t(lang, "contact_subtitle")}</p>
              <div className="contact-links">
                <a href={`mailto:${CONTACT.email}`} className="contact-item reveal"><Icon name="envelope" /><span>{CONTACT.email}</span></a>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="contact-item reveal"><Icon name="whatsapp" /><span>{CONTACT.whatsappLabel}</span></a>
                <a href={PROFILES.instagram} target="_blank" rel="noopener me" className="contact-item reveal"><Icon name="instagram" /><span>{CONTACT.instagramHandle}</span></a>
                <a href={PROFILES.linkedin} target="_blank" rel="noopener me" className="contact-item reveal"><Icon name="linkedin" /><span>LinkedIn</span></a>
                <a href={PROFILES.github} target="_blank" rel="noopener me" className="contact-item reveal"><Icon name="github" /><span>{CONTACT.githubHandle}</span></a>
              </div>
            </section>
          </div>
        </main>

        <button className="contact-fab" id="contactFab" aria-label={t(lang, "contact_fab_label")} onClick={() => {
          const isMobile = window.innerWidth < 768;
          window.open(isMobile ? CONTACT.whatsapp : `mailto:${CONTACT.email}`, "_blank", "noopener");
        }}>
          <Icon name="paperPlane" />
          <span className="sr-text">{t(lang, "contact_fab_label")}</span>
        </button>

        <Footer lang={lang} />
      </>
    );
  }
