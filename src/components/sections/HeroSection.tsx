"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, MessageCircle } from "lucide-react";
import { PROFILE, UI_COPY } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { PixelatedPortrait } from "@/components/PixelatedPortrait";
import { CrosshairCorners } from "@/components/CrosshairCorners";

export function HeroSection() {
  const { lang, isRTL } = useLanguage();
  const PrimaryArrow = isRTL ? ArrowLeft : ArrowRight;
  const whatsappHref =
    lang === "ar" ? PROFILE.whatsappUrlAr : PROFILE.whatsappUrl;

  return (
    <section className="relative border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-[1320px] px-5 pt-12 pb-16 sm:px-8 lg:px-12 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-start lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
              <span className="text-xs font-semibold text-[#4B5563] sm:text-sm">
                {UI_COPY.hero.badge[lang]}
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight font-bold text-[#111827] sm:text-6xl xl:text-[4.25rem]">
              {UI_COPY.hero.name[lang]}
            </h1>

            <p className="mt-3 font-[family-name:var(--font-display)] text-xl leading-snug font-bold text-[#C83A1A] sm:text-2xl lg:text-[1.75rem]">
              {UI_COPY.hero.subtitle[lang]}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              {UI_COPY.hero.tagline[lang]}
            </p>

            {/* CTA Buttons (min-h-[48px] touch targets + WCAG AA contrast) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#reels"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#FF5A36] px-6 py-3 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] shadow-sm transition-colors duration-200 hover:bg-[#FF7152] hover:shadow-md sm:text-base"
              >
                <span>{UI_COPY.hero.exploreBtn[lang]}</span>
                <PrimaryArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-6 py-3 font-[family-name:var(--font-display)] text-sm font-semibold text-[#111827] shadow-2xs transition-colors duration-200 hover:border-slate-300 hover:shadow-sm sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-[#C83A1A]" />
                <span>{UI_COPY.hero.collabBtn[lang]}</span>
              </motion.a>
            </div>

            {/* Clean Overview Counters */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-[#E5E7EB] pt-8">
              {UI_COPY.hero.stats.map((stat, idx) => (
                <div key={idx}>
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827] sm:text-2xl">
                    {stat.value[lang]}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B5563] sm:text-sm">
                    {stat.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Portrait Side with 1.2s Pixelate-to-Sharp Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none"
          >
            <div className="group relative rounded-2xl border border-[#E5E7EB] bg-white p-3.5 shadow-md transition-shadow duration-300 hover:shadow-lg">
              <CrosshairCorners />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F1F5F9]">
                <PixelatedPortrait
                  alt={
                    lang === "ar"
                      ? "صورة شخصية للمصور وصانع الفيديو سيف محمد في الجيزة، مصر"
                      : "Portrait of Saif Mohamed — Photographer, Video Creator & Photo Editor in Giza, Egypt"
                  }
                  primarySrc="/images/saif.png"
                  fallbackSrc="/images/saif.jpg"
                  sizes="(max-width: 1024px) 90vw, 38vw"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-1 text-xs font-medium text-[#4B5563]">
                <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#111827]">
                  {UI_COPY.hero.name[lang]}
                </span>
                <span>{UI_COPY.hero.portraitCaption[lang]}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
