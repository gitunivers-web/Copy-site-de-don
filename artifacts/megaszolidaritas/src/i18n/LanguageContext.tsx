import { createContext, useContext, useState, ReactNode } from "react";
import t, { Language, Translations } from "./translations";

type LanguageContextType = {
  lang: Language;
  setLang: (l: Language) => void;
  tr: Translations;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "fr",
  setLang: () => {},
  tr: t["fr"],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("fr");

  const setLang = (l: Language) => {
    setLangState(l);
    document.documentElement.lang = l;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, tr: t[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
