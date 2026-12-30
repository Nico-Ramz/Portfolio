import { createContext } from 'react';
import type { BilingualText, Language } from '../types/portfolio';

export interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (text: BilingualText) => string;
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);
