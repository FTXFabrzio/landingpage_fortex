import { useMemo } from 'react';
import { useLanguage } from './LanguageContext';
import { translations } from './translations';

export const useT = () => {
  const { lang } = useLanguage();

  return useMemo(() => {
    const dict = translations[lang] ?? translations.es;
    const t = (path) => {
      const parts = path.split('.');
      let cur = dict;
      for (const p of parts) cur = cur?.[p];
      return cur ?? path;
    };
    return { t, lang };
  }, [lang]);
};

