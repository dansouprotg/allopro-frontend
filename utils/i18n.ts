import { I18n } from 'i18n-js';
import { getLocales } from 'expo-localization';

const translations = {
  en: require('../translations/en.json'),
  fr: require('../translations/fr.json'),
};

const i18n = new I18n(translations);

i18n.enableFallback = true;
i18n.defaultLocale = 'fr'; // Default to French as requested

// Simple language initialization without storage to avoid errors
export const initLanguage = async () => {
  try {
    const deviceLocale = getLocales()[0].languageCode;
    if (Object.keys(translations).includes(deviceLocale)) {
      i18n.locale = deviceLocale;
    } else {
      i18n.locale = i18n.defaultLocale;
    }
  } catch (error) {
    console.log('Language initialization error:', error);
    // Fallback to default locale
    i18n.locale = i18n.defaultLocale;
  }
};

export const setLanguage = async (locale: string) => {
  try {
    i18n.locale = locale;
    // For now, just set the locale without persisting
  } catch (error) {
    console.log('Language setting error:', error);
  }
};

export default i18n;