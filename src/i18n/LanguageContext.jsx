import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LanguageContext = createContext(null);

const normalizeLang = (lang) => {
  if (!lang) return 'es';
  const short = lang.toLowerCase().slice(0, 2);
  return short === 'en' ? 'en' : 'es';
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'es';
    const stored = window.localStorage.getItem('fortex_lang');
    if (stored) return normalizeLang(stored);
    return normalizeLang(window.navigator.language);
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('fortex_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider />');
  return ctx;
};

