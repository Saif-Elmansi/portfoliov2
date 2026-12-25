"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

export type Locale = "en" | "ar";

interface LanguageContextValue {
  lang: Locale;
  dir: "ltr" | "rtl";
  isRTL: boolean;
  setLang: (lang: Locale) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  dir: "ltr",
  isRTL: false,
  setLang: () => {},
  toggleLang: () => {},
});

const STORAGE_KEY = "saif-creative-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "en") {
        setLangState(saved);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  }, [lang]);

  const setLang = (next: Locale) => setLangState(next);
  const toggleLang = () =>
    setLangState((prev) => (prev === "en" ? "ar" : "en"));

  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir,
        isRTL: lang === "ar",
        setLang,
        toggleLang,
      }}
    >
      <MotionConfig reducedMotion="user">
        <div dir={dir} className="min-h-screen overflow-x-clip">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-[#111827] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
          >
            {lang === "ar"
              ? "تخطي إلى المحتوى الرئيسي"
              : "Skip to main content"}
          </a>
          {children}
        </div>
      </MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
