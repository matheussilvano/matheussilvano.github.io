import { useEffect, useState } from "react";
import { ASSETS, t } from "../data/site-data.js";
import { ARTICLES } from "../data/articles.js";
import { CONTACT, HOME_PATH, PROFILES } from "../data/site-config.js";
import { Icon, LogoFull, LogoMark } from "./icons.jsx";

function getHeaderOffset() {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const varName = isMobile ? "--header-clearance-mobile" : "--header-clearance";
  const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(varName)) || 132;
  return value + 12;
}

export function smoothScrollToHref(href) {
  if (!href || !href.startsWith("#")) return;
  const target = document.querySelector(href);
  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
  window.scrollTo({ top, behavior: "smooth" });

  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, "", href);
  } else {
    window.location.hash = href;
  }
}

const FLAGS = [
  { lang: "pt", src: () => ASSETS.flagPt, label: "Português" },
  { lang: "en", src: () => ASSETS.flagEn, label: "English" },
  { lang: "es", src: () => ASSETS.flagEs, label: "Español" }
];

// On the home page each language has its own URL, so the flags are links.
// On the other pages they switch the interface language in place.
export function Controls({ lang, setLang, dark, setDark, langLinks = false, inline = false }) {
  const [hidden, setHidden] = useState(false);

  // On phones the controls hide while scrolling down and return on scroll up.
  useEffect(() => {
    if (inline) return undefined;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      setHidden(y > 90 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [inline]);

  return (
    <div className={inline ? "header-controls inline-controls" : `header-controls ${hidden ? "is-hidden" : ""}`}>
      <div className="language-selector" role="group" aria-label={t(lang, "lang_label")}>
        {FLAGS.map((flag) => {
          const img = <img src={flag.src()} alt="" width="28" height="28" className={`lang-flag ${lang === flag.lang ? "active" : ""}`} />;
          return langLinks ? (
            <a key={flag.lang} href={HOME_PATH[flag.lang]} hrefLang={flag.lang} lang={flag.lang} className="lang-option" aria-label={flag.label} aria-current={lang === flag.lang ? "page" : undefined} onClick={() => setLang(flag.lang)}>{img}</a>
          ) : (
            <button key={flag.lang} type="button" lang={flag.lang} className="lang-option" aria-label={flag.label} aria-pressed={lang === flag.lang} onClick={() => setLang(flag.lang)}>{img}</button>
          );
        })}
      </div>
      <button className="theme-toggle" type="button" aria-label={t(lang, "theme_toggle_label")} aria-pressed={dark} onClick={() => setDark((d) => !d)}>{dark ? "☀️" : "🌙"}</button>
    </div>
  );
}

// Site header: logo + links on desktop; logo + menu button (opening a panel with links,
// language and theme) on phones.
export function NavBar({ lang, setLang, dark, setDark, langLinks = false, items, active, onNavigate, brandHref = "/", onBrand }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return undefined;
    const onKey = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (event, item) => {
    setOpen(false);
    if (onNavigate) onNavigate(event, item);
  };

  const links = (className) => (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.id}>
          <a href={item.href} className={active === item.id ? "active" : ""} aria-current={active === item.id ? "page" : undefined} onClick={(event) => go(event, item)}>{item.label}</a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <nav className="top-nav" aria-label={t(lang, "menu_label")}>
        <a href={brandHref} className="nav-brand" aria-label="Matheus Silvano" onClick={(event) => { setOpen(false); if (onBrand) onBrand(event); }}><LogoMark /></a>
        {links("nav-links")}
        <button type="button" className={`menu-toggle ${open ? "is-open" : ""}`} aria-expanded={open} aria-controls="mobile-menu" aria-label={t(lang, open ? "menu_close" : "menu_open")} onClick={() => setOpen((o) => !o)}>
          <span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>
        </button>
      </nav>
      <Controls lang={lang} setLang={setLang} dark={dark} setDark={setDark} langLinks={langLinks} />
      <div id="mobile-menu" className={`mobile-menu ${open ? "open" : ""}`} inert={open ? undefined : true}>
        {links("mobile-menu-links")}
        <div className="mobile-menu-footer">
          <Controls lang={lang} setLang={setLang} dark={dark} setDark={setDark} langLinks={langLinks} inline />
          <SocialLinks />
        </div>
      </div>
      {open ? <button type="button" className="mobile-menu-backdrop" aria-label={t(lang, "menu_close")} onClick={() => setOpen(false)}></button> : null}
    </>
  );
}

// Header for the inner pages: plain links to the indexable pages.
export function SiteNav({ lang, setLang, dark, setDark, current }) {
  const items = [
    { id: "home", href: "/", label: t(lang, "nav_home") },
    { id: "projects", href: "/projetos/", label: t(lang, "nav_projects") },
    { id: "career", href: "/trajetoria/", label: t(lang, "nav_career") },
    { id: "courses", href: "/cursos/", label: t(lang, "nav_courses") },
    ...(ARTICLES.length ? [{ id: "articles", href: "/artigos/", label: t(lang, "nav_articles") }] : []),
    { id: "contact", href: "/#contact", label: t(lang, "nav_contact") }
  ];
  return <NavBar lang={lang} setLang={setLang} dark={dark} setDark={setDark} items={items} active={current} />;
}

// Bar pinned to the bottom of the screen on phones, shown after the hero.
export function MobileCtaBar({ lang }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className={`mobile-cta ${visible ? "visible" : ""}`} inert={visible ? undefined : true}>
      <span>{t(lang, "cta_bar_text")}</span>
      <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="btn btn-primary"><Icon name="whatsapp" /> WhatsApp</a>
      <a href={PROFILES.instagram} target="_blank" rel="noopener me" className="mobile-cta-icon" aria-label="Instagram"><Icon name="instagram" /></a>
    </div>
  );
}

export function SocialLinks({ className = "social-links" }) {
  return (
    <ul className={className}>
      <li><a href={PROFILES.instagram} target="_blank" rel="noopener me" aria-label={`Instagram ${CONTACT.instagramHandle}`}><Icon name="instagram" /></a></li>
      <li><a href={PROFILES.linkedin} target="_blank" rel="noopener me" aria-label="LinkedIn"><Icon name="linkedin" /></a></li>
      <li><a href={PROFILES.github} target="_blank" rel="noopener me" aria-label={`GitHub ${CONTACT.githubHandle}`}><Icon name="github" /></a></li>
    </ul>
  );
}

export function Footer({ lang }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="/" className="footer-brand" aria-label="Matheus Silvano"><LogoFull /></a>
        <nav aria-label="Rodapé">
          <ul className="footer-links">
            <li><a href="/projetos/">{t(lang, "nav_projects")}</a></li>
            <li><a href="/trajetoria/">{t(lang, "nav_career")}</a></li>
            <li><a href="/cursos/">{t(lang, "nav_courses")}</a></li>
            {ARTICLES.length ? <li><a href="/artigos/">{t(lang, "nav_articles")}</a></li> : null}
          </ul>
        </nav>
        <SocialLinks />
      </div>
      <p>{t(lang, "footer_text")}</p>
    </footer>
  );
}

export function ScrollArrow({ href, label, inline = false, showText = true, prompt = "" }) {
  const textLabel = prompt ? `${prompt} ${label}` : label;
  return (
    <a
      href={href}
      className={`scroll-down-arrow ${inline ? "scroll-down-arrow-inline" : ""}`}
      aria-label={showText ? undefined : label}
      onClick={(event) => {
        if (!href || !href.startsWith("#")) return;
        event.preventDefault();
        smoothScrollToHref(href);
      }}
    >
      {showText ? <span className="scroll-text">{textLabel}</span> : null}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="32" height="32" aria-hidden="true">
        <path d="M11.9997 13.1714L16.9495 8.22168L18.3637 9.63589L11.9997 15.9999L5.63574 9.63589L7.04996 8.22168L11.9997 13.1714Z"></path>
      </svg>
    </a>
  );
}

// Header used by the inner pages (projects, career, courses, articles).
export function PageHero({ title, subtitle, children }) {
  return (
    <header className="hero page-hero">
      <div className="hero-content">
        <h1 className="hero-title">{title}</h1>
        {subtitle ? <p className="hero-subtitle">{subtitle}</p> : null}
        {children ? <div className="hero-buttons">{children}</div> : null}
      </div>
    </header>
  );
}
