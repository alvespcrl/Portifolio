import { createContext, useContext, useEffect, useState } from 'react';
import { pt } from '../i18n/pt';
import { en } from '../i18n/en';

const translations = { pt, en };
const HTML_LANG = { pt: 'pt-BR', en: 'en' };
const LanguageContext = createContext(null);

function readSavedLanguage() {
  try {
    const saved = localStorage.getItem('language');
    return Object.keys(translations).includes(saved) ? saved : 'pt';
  } catch {
    return 'pt';
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(readSavedLanguage);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language];
    try { localStorage.setItem('language', language); } catch { /* sem storage */ }
  }, [language]);

  // texto de interface: t('nav.about')
  const t = (path) => {
    const keys = path.split('.');
    let current = translations[language];
    for (const key of keys) {
      if (current && current[key] !== undefined) current = current[key];
      else {
        if (import.meta.env.DEV) console.warn('i18n: chave ausente:', path);
        return path;
      }
    }
    return current;
  };

  // conteúdo bilíngue dos arquivos de data/: l({ pt: '...', en: '...' })
  const l = (field) => field?.[language] ?? field?.pt ?? '';

  return (
    <LanguageContext.Provider value={{ language, changeLanguage: setLanguage, t, l }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage deve ser usado dentro de um LanguageProvider');
  return ctx;
}