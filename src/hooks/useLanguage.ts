import { useEffect, useState } from 'react';
import { uiCopy } from '../data/siteContent';
import type { Language } from '../types';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = localStorage.getItem('lang');
    if (stored === 'en' || stored === 'tr') return stored;
  } catch {
    // Default to English for international GitHub / Hugging Face audience
  }
  return 'en';
}

export function useLanguage() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = uiCopy[lang].pageTitle;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  return { lang, setLang };
}
