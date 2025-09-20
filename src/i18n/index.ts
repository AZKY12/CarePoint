import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en.json';
import si from './si.json';
import ta from './ta.json';

const resources = {
  en: { translation: en },
  si: { translation: si },
  ta: { translation: ta }
};

// Get saved language from localStorage
const savedLanguage = (() => {
  try {
    const stored = localStorage.getItem('saha-hub-settings');
    if (stored) {
      const settings = JSON.parse(stored);
      return settings.state?.settings?.language || 'en';
    }
  } catch (error) {
    console.warn('Failed to load saved language:', error);
  }
  return 'en';
})();

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage, // Use saved language as default
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // React already escapes
    }
  });

export default i18n;