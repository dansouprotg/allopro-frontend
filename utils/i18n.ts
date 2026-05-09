import { I18n } from 'i18n-js';
import { getLocales } from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';

const translations = {
  en: require('../translations/en.json'),
  fr: require('../translations/fr.json'),
};

const i18n = new I18n(translations);

i18n.enableFallback = true;
i18n.defaultLocale = 'fr'; // Default to French for Togo

const LANGUAGE_KEY = '@allo_pro_language';

// Initialize language from storage or device locale
export const initLanguage = async () => {
  try {
    // Check if user has a saved preference
    const savedLang = await AsyncStorage.getItem(LANGUAGE_KEY);
    if (savedLang && Object.keys(translations).includes(savedLang)) {
      i18n.locale = savedLang;
      return;
    }

    // Fall back to device locale
    const deviceLocale = getLocales()[0]?.languageCode || 'fr';
    if (Object.keys(translations).includes(deviceLocale)) {
      i18n.locale = deviceLocale;
    } else {
      i18n.locale = i18n.defaultLocale;
    }
  } catch (error) {
    console.log('Language initialization error:', error);
    i18n.locale = i18n.defaultLocale;
  }
};

// Set language and persist to storage
export const setLanguage = async (locale: string) => {
  try {
    i18n.locale = locale;
    await AsyncStorage.setItem(LANGUAGE_KEY, locale);
  } catch (error) {
    console.log('Language setting error:', error);
  }
};

// Get current language
export const getCurrentLanguage = (): string => {
  return i18n.locale;
};

export default i18n;