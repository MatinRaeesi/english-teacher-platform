import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import fa from "./locales/fa.json";
import en from "./locales/en.json";

const savedLang = localStorage.getItem("lang") || "fa";

i18n.use(initReactI18next).init({
  resources: {
    fa: { translation: fa },
    en: { translation: en },
  },
  lng: savedLang,
  fallbackLng: "fa",
  interpolation: { escapeValue: false },
});

const applyDirection = (lang) => {
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.documentElement.lang = lang;
};

applyDirection(savedLang);

i18n.on("languageChanged", (lang) => {
  localStorage.setItem("lang", lang);
  applyDirection(lang);
});

export default i18n;