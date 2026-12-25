"use client";

import React from "react";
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
      <div className="mx-auto max-w-[1320px] px-4 pt-5 pb-10 sm:px-8 sm:pt-12 sm:pb-16 lg:px-12 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Text + CTAs — Compact on 360px–430px so headline, CTAs & portrait all fit above the fold */}
          <div className="text-start lg:col-span-7">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1 shadow-2xs sm:mb-6 sm:px-4 sm:py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
              <span className="text-xs font-semibold text-[#4B5563] sm:text-sm">
                {UI_COPY.hero.badge[lang]}
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-[2rem] leading-[1.12] font-bold text-[#111827] sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              {UI_COPY.hero.name[lang]}
            </h1>

            <p className="mt-2 font-[family-name:var(--font-display)] text-base leading-snug font-bold text-[#C83A1A] sm:mt-3 sm:text-2xl lg:text-[1.75rem]">
              {UI_COPY.hero.subtitle[lang]}
            </p>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:mt-5 sm:text-lg">
              {UI_COPY.hero.tagline[lang]}
            </p>

            {/* Touch-friendly side-by-side CTA Buttons on mobile & desktop */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-4">
              <a
                href="#reels"
                className="group inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF5A36] px-4 py-2.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF7152] hover:shadow-md active:scale-[0.98] sm:min-h-[48px] sm:flex-none sm:px-6 sm:py-3 sm:text-base"
              >
                <span>{UI_COPY.hero.exploreBtn[lang]}</span>
                <PrimaryArrow className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 font-[family-name:var(--font-display)] text-sm font-semibold text-[#111827] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm active:scale-[0.98] sm:min-h-[48px] sm:flex-none sm:px-6 sm:py-3 sm:text-base"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#C83A1A]" />
                <span>{UI_COPY.hero.collabBtn[lang]}</span>
              </a>
            </div>

            {/* Desktop Stats Strip (On mobile, rendered below the portrait so the portrait sits above the fold) */}
            <div className="mt-12 hidden grid-cols-3 gap-4 border-t border-[#E5E7EB] pt-8 lg:grid">
              {UI_COPY.hero.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E5E7EB] bg-white/85 px-4 py-3.5 shadow-2xs"
                >
                  <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827] xl:text-lg">
                    {stat.value[lang]}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B5563]">
                    {stat.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Portrait Side — Sized on mobile so headline + CTAs + portrait sit comfortably above the fold */}
          <div className="mx-auto w-full max-w-[265px] sm:max-w-[360px] lg:col-span-5 lg:max-w-none">
            <div className="group relative rounded-2xl border border-[#E5E7EB] bg-white p-2.5 shadow-md transition-shadow duration-300 hover:shadow-lg sm:p-3.5">
              <CrosshairCorners />
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-[#F1F5F9] sm:aspect-[4/5]">
                <PixelatedPortrait
                  alt={
                    lang === "ar"
                      ? "صورة شخصية للمصور وصانع الفيديو سيف محمد في الجيزة، مصر"
                      : "Portrait of Saif Mohamed — Photographer, Video Creator & Photo Editor in Giza, Egypt"
                  }
                  primarySrc="/images/saif.png"
                  fallbackSrc="/images/saif.jpg"
                  sizes="(max-width: 640px) 265px, (max-width: 1024px) 360px, 38vw"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1 text-[11px] font-medium text-[#4B5563] sm:mt-3.5 sm:text-xs">
                <span className="font-[family-name:var(--font-display)] text-xs font-bold text-[#111827] sm:text-sm">
                  {UI_COPY.hero.name[lang]}
                </span>
                <span className="truncate">
                  {UI_COPY.hero.portraitCaption[lang]}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Stats Strip (Below portrait so it doesn't push portrait off-screen) */}
          <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3 sm:gap-3.5 lg:hidden">
            {UI_COPY.hero.stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 shadow-2xs sm:block sm:py-3.5"
              >
                <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] sm:text-base">
                  {stat.value[lang]}
                </p>
                <p className="text-xs text-[#4B5563] sm:mt-0.5">
                  {stat.label[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
