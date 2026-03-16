import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { detectLanguageAsync } from '../i18n/languageDetection';

/**
 * Hook to perform asynchronous language detection on app mount
 * If user has no saved preference and browser language didn't match,
 * this will fetch geolocation data and switch language if needed
 *
 * Should be called once in the main App component
 */
export const useAutoLanguageDetection = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Run async geolocation detection
    detectLanguageAsync().then((detectedLanguage) => {
      // If a language was detected via geolocation and it's different from current
      if (detectedLanguage && detectedLanguage !== i18n.language) {
        i18n.changeLanguage(detectedLanguage);
        // Optionally save it to localStorage for consistency
        localStorage.setItem('language', detectedLanguage);
      }
    });
  }, []); // Run only once on mount
};
