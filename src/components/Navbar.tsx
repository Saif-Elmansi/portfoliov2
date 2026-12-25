"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ArrowUpLeft } from "lucide-react";
import { PROFILE, UI_COPY } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const { lang, isRTL, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: UI_COPY.nav.reels[lang], href: "#reels" },
    { label: UI_COPY.nav.editing[lang], href: "#editing" },
    { label: UI_COPY.nav.photography[lang], href: "#photography" },
    { label: UI_COPY.nav.skills[lang], href: "#skills" },
  ];

  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E5E7EB] bg-white/95 shadow-[0_1px_3px_rgba(17,24,39,0.04)] backdrop-blur-xl"
          : "border-b border-[#E5E7EB]/70 bg-[#F8F9FA]/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-4 sm:px-8 md:h-20 lg:px-12">
        {/* Start: Brand Logo */}
        <Link
          href="#top"
          aria-label={
            lang === "ar"
              ? "سيف محمد — العودة لأعلى الصفحة"
              : "Saif Mohamed — Back to top"
          }
          className="group relative inline-flex min-h-[44px] items-center gap-0.5 rounded-lg px-1"
        >
          <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] transition-colors group-hover:text-black">
            {UI_COPY.nav.logo[lang]}
          </span>
          <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#FF5A36]">
            .
          </span>
          <span className="ms-3 hidden items-center gap-1.5 border-s border-[#E5E7EB] ps-3 text-xs font-medium text-[#4B5563] xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A36]" />
            <span>{UI_COPY.nav.location[lang]}</span>
          </span>
        </Link>

        {/* Center: Section Links */}
        <nav
          aria-label={lang === "ar" ? "التنقل الرئيسي" : "Primary Navigation"}
          className="hidden items-center gap-1 md:flex lg:gap-2"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 font-[family-name:var(--font-display)] text-sm font-semibold text-[#4B5563] transition-colors duration-200 hover:bg-slate-100/80 hover:text-[#111827]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* End: Language Switcher ("EN | عربي") + "Contact" CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <div
            role="group"
            aria-label={
              lang === "ar" ? "تغيير لغة الموقع" : "Switch site language"
            }
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#E5E7EB] bg-white p-1 text-xs font-semibold shadow-2xs"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-label="Switch language to English"
              aria-pressed={lang === "en"}
              className={`relative min-h-[34px] rounded-lg px-3 py-1.5 transition-colors ${
                lang === "en"
                  ? "text-white"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              {lang === "en" && (
                <motion.span
                  layoutId="nav-lang-pill"
                  className="absolute inset-0 rounded-lg bg-[#111827]"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                />
              )}
              <span className="relative z-10">EN</span>
            </button>
            <span aria-hidden="true" className="px-1 text-slate-300 select-none">
              |
            </span>
            <button
              type="button"
              onClick={() => setLang("ar")}
              aria-label="تغيير اللغة إلى العربية"
              aria-pressed={lang === "ar"}
              className={`relative min-h-[34px] rounded-lg px-3 py-1.5 font-['Cairo',sans-serif] transition-colors ${
                lang === "ar"
                  ? "text-white"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              {lang === "ar" && (
                <motion.span
                  layoutId="nav-lang-pill"
                  className="absolute inset-0 rounded-lg bg-[#111827]"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                />
              )}
              <span className="relative z-10">عربي</span>
            </button>
          </div>

          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF5A36] px-5 py-2.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] shadow-sm transition-colors duration-200 hover:bg-[#FF7152] hover:shadow-md"
          >
            <span>{UI_COPY.nav.contactCta[lang]}</span>
            <ArrowIcon className="h-4 w-4 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        {/* Mobile Controls (all min-h-[44px] touch targets) */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            aria-label={
              lang === "en"
                ? "تغيير اللغة إلى العربية"
                : "Switch language to English"
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-3 text-xs font-bold text-[#111827]"
          >
            {lang === "en" ? "عربي" : "EN"}
          </button>

          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#FF5A36] px-3.5 font-[family-name:var(--font-display)] text-xs font-bold text-[#111827]"
          >
            {UI_COPY.nav.contactCta[lang]}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? lang === "ar"
                  ? "إغلاق القائمة"
                  : "Close navigation menu"
                : lang === "ar"
                  ? "فتح القائمة"
                  : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:border-slate-300"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-b border-[#E5E7EB] bg-white md:hidden"
          >
            <div className="mx-auto flex flex-col gap-1 px-5 py-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-slate-100 py-3 font-[family-name:var(--font-display)] text-base font-semibold text-[#111827] transition-colors hover:text-[#C83A1A]"
                >
                  <span>{item.label}</span>
                </a>
              ))}

              <div className="mt-4 flex items-center justify-between pt-2 text-xs font-medium">
                <span className="text-[#4B5563]">{PROFILE.handle}</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-semibold text-[#C83A1A] hover:underline"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
