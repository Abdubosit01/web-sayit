import React, { createContext, useState } from "react";

// Kontekst yaratish
export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const translations = {
    en: { home: "HOME", about: "ABOUT", services: "SERVICES", blog: "BLOG", contact: "CONTACT" },
    uz: { home: "BOSH SAHIFA", about: "BIZ HAQIMIZDA", services: "XIZMATLAR", blog: "BLOG", contact: "ALOQA" },
    ru: { home: "ГЛАВНАЯ", about: "О НАС", services: "УСЛУГИ", blog: "БЛОГ", contact: "КОНТАКТЫ" },
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};