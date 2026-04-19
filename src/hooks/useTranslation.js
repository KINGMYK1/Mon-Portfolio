import { useContext, useCallback } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import enTranslations from '../locales/en/translation.json';
import frTranslations from '../locales/fr/translation.json';

const translations = {
  en: enTranslations,
  fr: frTranslations,
};

// Cache to avoid splitting the same key strings repeatedly
const keyCache = new Map();

const useTranslation = () => {
  const { language } = useContext(LanguageContext);

  // Vérifie si la langue est supportée
  const currentTranslations = translations[language] || translations.en;

  // Fonction pour récupérer une traduction par clé, memoized pour éviter les re-renders
  const translate = useCallback((key) => {
    let keys = keyCache.get(key);
    if (!keys) {
      keys = key.split('.');
      keyCache.set(key, keys);
    }
    return keys.reduce((obj, k) => (obj && obj[k] !== undefined ? obj[k] : null), currentTranslations);
  }, [currentTranslations]);

  return translate;
};

export default useTranslation;