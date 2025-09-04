// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enTranslation from "../utils/languages/en/translation.json";
// import frTranslation from "../utils/languages/tl/translation.json";

i18n
  .use(LanguageDetector) // Detects language
  .use(initReactI18next) // Connects i18next to React
  .init({
    fallbackLng: "en", // default language
    debug: true, // logs in development

    interpolation: {
      escapeValue: false, // React already protects from XSS
    },

    backend: {
      // if loading translations from files via xhr
    },

    resources: {
      en: {
        translation: enTranslation,
      },
      // fr: {
      //   translation: frTranslation,
      // },
    },
  });

export default i18n;
