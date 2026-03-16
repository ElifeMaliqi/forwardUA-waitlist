/**
 * Language detection utility
 * Supports: 1. Browser language (navigator.language)
 *          2. IP-based geolocation fallback
 *          3. localStorage preference (highest priority)
 */

export const SUPPORTED_LANGUAGES = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  ar: 'العربية',
  uk: 'Українська',
  es: 'Español',
};

// Map country codes to language preferences
// Prioritizes local language where applicable
const COUNTRY_TO_LANGUAGE: Record<string, string> = {
  // English-speaking countries
  US: 'en',
  GB: 'en',
  AU: 'en',
  CA: 'en', // North America defaults to en, fr in Quebec but we'll use en as default
  IE: 'en',
  NZ: 'en',

  // German-speaking countries
  DE: 'de',
  AT: 'de',
  CH: 'de', // Note: CH could be de/fr/it, preferring de as default
  LI: 'de',

  // French-speaking countries
  FR: 'fr',
  BE: 'fr',
  LU: 'fr',
  BJ: 'fr',
  BF: 'fr',
  CD: 'fr',
  CG: 'fr',
  CI: 'fr',
  CM: 'fr',
  GA: 'fr',
  GQ: 'fr',
  ML: 'fr',
  NE: 'fr',
  SN: 'fr',
  TG: 'fr',

  // Spanish-speaking countries
  ES: 'es',
  MX: 'es',
  AR: 'es',
  CO: 'es',
  PE: 'es',
  VE: 'es',
  CL: 'es',
  EC: 'es',
  BO: 'es',
  PY: 'es',
  UY: 'es',
  GT: 'es',
  SV: 'es',
  HN: 'es',
  NI: 'es',
  CR: 'es',
  PA: 'es',
  DO: 'es',
  CU: 'es',
  PH: 'en', // Philippines - English due to historical reasons

  // Ukrainian
  UA: 'uk',

  // Arabic-speaking countries (partial list)
  SA: 'ar',
  AE: 'ar',
  QA: 'ar',
  KW: 'ar',
  BH: 'ar',
  OM: 'ar',
  YE: 'ar',
  JO: 'ar',
  SY: 'ar',
  IQ: 'ar',
  LB: 'ar',
  PS: 'ar',
  IL: 'en', // Israel - English as default for international platform
  EG: 'ar',
  LY: 'ar',
  DZ: 'ar',
  TN: 'ar',
  MA: 'ar',
  SD: 'ar',
  TZ: 'en', // Tanzania - English is widely spoken
};

/**
 * Detect browser language preference
 * Returns language code (e.g., 'en', 'de', 'fr') or empty string if not supported
 */
export const detectBrowserLanguage = (): string => {
  // Get first language from browser
  const lang = navigator.language || navigator.languages?.[0];
  if (!lang) return '';

  // Extract base language code (e.g., 'en' from 'en-US')
  const baseLanguage = lang.split('-')[0].toLowerCase();

  return Object.keys(SUPPORTED_LANGUAGES).includes(baseLanguage)
    ? baseLanguage
    : '';
};

/**
 * Fetch country code from IP geolocation API
 * Uses public IP geolocation service (geojs.io is fast and free)
 */
export const fetchCountryFromIP = async (): Promise<string | null> => {
  try {
    // Using geojs.io - fast, reliable, free, no API key needed
    const response = await fetch('https://get.geojs.io/v1/ip/country.json', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) throw new Error('Geolocation fetch failed');
    const data = await response.json();
    return data?.country?.toUpperCase() || null;
  } catch (error) {
    console.warn('Geolocation API error:', error);
    return null;
  }
};

/**
 * Get language from country code
 */
export const getLanguageFromCountry = (countryCode: string): string | null => {
  const upperCountry = countryCode.toUpperCase();
  return COUNTRY_TO_LANGUAGE[upperCountry] || null;
};

/**
 * Get cached geolocation data from localStorage
 * Cache is valid for 24 hours
 */
export const getCachedGeolocation = (): { country: string; timestamp: number } | null => {
  const cached = localStorage.getItem('geolocation_cache');
  if (!cached) return null;

  try {
    const data = JSON.parse(cached);
    const now = Date.now();
    const cacheAge = now - data.timestamp;
    const oneDayMs = 24 * 60 * 60 * 1000;

    // Return cached data if less than 24 hours old
    if (cacheAge < oneDayMs) {
      return data;
    }

    // Cache expired, remove it
    localStorage.removeItem('geolocation_cache');
    return null;
  } catch {
    localStorage.removeItem('geolocation_cache');
    return null;
  }
};

/**
 * Cache geolocation result in localStorage
 */
export const cacheGeolocation = (country: string): void => {
  localStorage.setItem(
    'geolocation_cache',
    JSON.stringify({
      country,
      timestamp: Date.now(),
    })
  );
};

/**
 * Main automatic language detection
 * Priority: localStorage > browser language > geolocation > English
 *
 * Note: This runs synchronously for initial page load
 */
export const detectLanguageSynchronous = (): string => {
  // 1. Check localStorage (user preference has highest priority)
  const savedLanguage = localStorage.getItem('language');
  if (savedLanguage && Object.keys(SUPPORTED_LANGUAGES).includes(savedLanguage)) {
    return savedLanguage;
  }

  // 2. Try browser language
  const browserLang = detectBrowserLanguage();
  if (browserLang) {
    return browserLang;
  }

  // 3. Try cached geolocation
  const cached = getCachedGeolocation();
  if (cached) {
    const countryLang = getLanguageFromCountry(cached.country);
    if (countryLang) {
      return countryLang;
    }
  }

  // 4. Default to English
  return 'en';
};

/**
 * Asynchronous geolocation fetch
 * Should be called in useEffect to update language if geolocation provides better match
 * This runs in the background without blocking initial page load
 */
export const detectLanguageAsync = async (): Promise<string | null> => {
  // Skip if user already has a saved preference
  if (localStorage.getItem('language')) {
    return null;
  }

  // Skip if browser language already matched
  if (detectBrowserLanguage()) {
    return null;
  }

  const country = await fetchCountryFromIP();
  if (!country) return null;

  // Cache the geolocation result
  cacheGeolocation(country);

  // Get language from country
  const language = getLanguageFromCountry(country);
  return language || null;
};
