import { useEffect, useRef, useState } from "react";
import { TEXT } from "../data/site-data.js";
import { HTML_LANG } from "../data/site-config.js";

// The first render must match the prerendered HTML, so the saved language and theme
// are applied only after hydration. The theme class itself is set before paint by an
// inline script in index.html, so there is no flash.
export function useSiteState(initialLang, { followSavedLanguage = false } = {}) {
  const [lang, setLangState] = useState(initialLang);
  const [dark, setDark] = useState(false);
  const mounted = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem("language");
    if (followSavedLanguage && TEXT[saved] && saved !== initialLang) setLangState(saved);
    setDark(document.body.classList.contains("dark"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang] || lang;
  }, [lang]);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    localStorage.setItem("theme", dark ? "dark" : "light");
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const setLang = (next) => {
    localStorage.setItem("language", next);
    setLangState(next);
  };

  return { lang, setLang, dark, setDark };
}
