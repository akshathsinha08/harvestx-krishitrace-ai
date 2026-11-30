import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
// eslint-disable-next-line @typescript-eslint/no-var-requires
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation files
import enCommon from './locales/en/common.json';
import odCommon from './locales/od/common.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    interpolation: {
      escapeValue: false,
    },
    defaultNS: 'common',
    ns: ['common'],
    detection: {
      order: ['localStorage', 'cookie', 'htmlTag', 'pathname', 'querystring', 'navigator'],
      caches: ['localStorage'],
    },
    resources: {
      en: {
        common: enCommon,
      },
      od: {
        common: odCommon,
      },
    },
  });

export default i18n;