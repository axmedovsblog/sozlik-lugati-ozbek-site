import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { LanguageContext } from "@/i18n/language-context";
import {
  defaultLanguage,
  isLanguage,
  translations,
  type Language,
} from "@/i18n/translations";

const STORAGE_KEY = "site-language";

const getInitialLanguage = (): Language => {
  if (typeof window === "undefined") {
    return defaultLanguage;
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored && isLanguage(stored) ? stored : defaultLanguage;
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language],
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
