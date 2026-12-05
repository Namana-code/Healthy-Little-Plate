import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from './translations';

const LanguageContext = createContext();
const LANG_KEY = 'nutrikids_lang';

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'kn' ? 'kn' : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
  }, [lang]);

  const setLang = (nextLang) => {
    const valid = nextLang === 'kn' ? 'kn' : 'en';
    localStorage.setItem(LANG_KEY, valid);
    setLangState(valid);
  };

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'kn' : 'en');
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
