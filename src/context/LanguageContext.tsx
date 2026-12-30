import { useEffect, useState, type ReactNode } from 'react';
import type { BilingualText, Language } from '../types/portfolio';
import { LanguageContext } from './languageContextStore';

const STORAGE_KEY = 'nico-ramz-portfolio-lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'es';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleLang = () => {
    setLang(lang === 'es' ? 'en' : 'es');
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'es'
        ? 'Nicolás Ramírez — Desarrollador Full-Stack & Ingeniería en Sistemas'
        : 'Nicolás Ramírez — Full-Stack Developer & Systems Engineering';
  }, [lang]);

  const t = (text: BilingualText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
