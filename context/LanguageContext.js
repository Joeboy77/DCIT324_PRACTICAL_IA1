import React, { createContext, useState, useMemo } from 'react';

export const LanguageContext = createContext({});

const translations = {
  en: {
    campusNews: 'Campus News',
    loadingNews: 'Loading news...',
    unableToLoad: 'Unable to load news. Please try again later.',
    tapToReadMore: 'Tap to read more',
    switchTo: 'Switch to',
    english: 'English',
    french: 'Français',
  },
  fr: {
    campusNews: "Nouvelles du campus",
    loadingNews: "Chargement des nouvelles...",
    unableToLoad: "Impossible de charger les nouvelles. Veuillez réessayer plus tard.",
    tapToReadMore: 'Appuyez pour lire la suite',
    switchTo: 'Basculer en',
    english: 'English',
    french: 'Français',
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => setLanguage((l) => (l === 'en' ? 'fr' : 'en'));

  const t = (key) => {
    if (!key) return '';
    return translations[language] && translations[language][key]
      ? translations[language][key]
      : key;
  };

  const value = useMemo(() => ({ language, toggleLanguage, t }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export default LanguageContext;
