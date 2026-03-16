import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en.json';
import deTranslations from './locales/de.json';
import frTranslations from './locales/fr.json';
import arTranslations from './locales/ar.json';
import ukTranslations from './locales/uk.json';
import esTranslations from './locales/es.json';
import { detectLanguageSynchronous } from './languageDetection';

export const SUPPORTED_LANGUAGES = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  ar: 'العربية',
  uk: 'Українська',
  es: 'Español',
};

const resources = {
  en: { translation: enTranslations },
  de: { translation: deTranslations },
  fr: { translation: frTranslations },
  ar: { translation: arTranslations },
  uk: { translation: ukTranslations },
  es: { translation: esTranslations },
};

// Get language from localStorage, browser detection, or geolocation cache
// Priority: localStorage > browser language > cached geolocation > English (fallback)
const getInitialLanguage = () => {
  return detectLanguageSynchronous();
};

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
