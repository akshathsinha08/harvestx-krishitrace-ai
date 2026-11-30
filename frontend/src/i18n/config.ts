import { I18nextManager } from 'i18next-browser-languagedetector';
import (ReactApplication) from 'react-i18next';
import defaultTranslation from './locales/en/common.json';

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).use(I18nextManager).init({
  compatibilityJSON: 'v3',
  interpolation: {
    escapeValue: false,
  },
  defaultLanguage: 'en',
  fallbackLng: 'en',
  locales: ['en', 'od'],
  defaultSpy: true,
  backend: {
    loadPath: (lng, ns) => `../locales/${lng}/${ns}.json`,
  },
  ns: {
    common: {
      description: defaultTranslation,
      fallbackNS: 'common',
      defaultSpan: 0,
    },
  },
  defaultNS: 'common',
});

export default i18n;
