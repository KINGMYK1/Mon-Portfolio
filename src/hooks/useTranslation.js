import { useContext, useCallback } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import enTranslations from '../locales/en/translation.json';
import frTranslations from '../locales/fr/translation.json';

const translations = {
  en: enTranslations,
  fr: frTranslations,
};

const useTranslation = () => {
  const { language } = useContext(LanguageContext);

  // Fonction pour récupérer une traduction par clé
  const translate = useCallback((key) => {
    // Vérifie si la langue est supportée
    const currentTranslations = translations[language] || translations.en;

    const keys = key.split('.');
    return keys.reduce((obj, k) => (obj && obj[k] !== undefined ? obj[k] : null), currentTranslations);
  }, [language]);

  return translate;
};

export default useTranslation;