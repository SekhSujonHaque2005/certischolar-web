import i18n from 'i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { normalizeLegacyHash, resolveRouteFromLocation } from './utils/navigation';

function getInitialNamespaces() {
  if (typeof window === 'undefined') return ['common'];
  normalizeLegacyHash();
  const { view } = resolveRouteFromLocation();
  if (view === 'landing') return ['common', 'landing'];
  if (view === 'about') return ['common', 'about'];
  if (view === 'faq') return ['common', 'faq'];
  if (view === 'scholarships' || view === 'scholarship-detail') return ['common', 'pages', 'landing'];
  if (view === 'contact') return ['common', 'pages', 'faq'];
  return ['common', 'pages'];
}

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: ['en', 'hi', 'pa', 'bn'],
    load: 'languageOnly',
    fallbackLng: 'en',
    ns: getInitialNamespaces(),
    defaultNS: 'common',
    debug: false,
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
      requestOptions: {
        cache: 'no-cache',
      },
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'cs_lang',
    },
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: true,
    },
  });

export default i18n;