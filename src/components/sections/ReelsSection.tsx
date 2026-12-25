"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowUpLeft,
  Film,
  ImageOff,
  MessageCircle,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  PROFILE,
  UI_COPY,
  REEL_LOCALIZATION,
  type ReelItem,
} from "@/data/portfolioData";
import { PORTFOLIO_REELS } from "@/data/reelManifest.generated";
import { useLanguage, type Locale } from "@/context/LanguageContext";

type ReelFilterKey = "all" | "ai" | "filmed";

function ReelCard({
  item,
  lang,
  onSelect,
}: {
  item: ReelItem;
  lang: Locale;
  onSelect: (item: ReelItem) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const meta = REEL_LOCALIZATION[item.id];
  const title = meta ? meta.title[lang] : item.title;
  const subtitle = meta ? meta.subtitle[lang] : item.subtitle;
  const badge = meta ? meta.badge[lang] : item.clientOrBrief;
  const tags = meta ? meta.tags[lang] : item.tags;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
        if (!entry.isIntersecting) videoRef.current?.pause();
      },
      { rootMargin: "200px 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !inViewport || videoError) return;
    if (hovered) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [hovered, inViewport, videoError]);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group relative flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-2xs transition-shadow duration-300 hover:border-slate-300 hover:shadow-md"
    >
      <div>
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={
            lang === "ar" ? `تشغيل فيديو: ${title}` : `Play reel: ${title}`
          }
          className="relative block aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#F1F5F9] text-start"
        >
          {posterError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-xs text-[#4B5563]">
              <ImageOff className="h-6 w-6 text-[#6B7280]" />
              <span>{title}</span>
            </div>
          ) : (
            <Image
              src={item.thumbnail}
              alt={
                lang === "ar"
                  ? `غلاف فيديو ريل: ${title} — سيف محمد`
                  : `Reel thumbnail: ${title} — Saif Mohamed`
              }
              fill
              loading="lazy"
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
              onError={() => setPosterError(true)}
              className={`object-cover transition-transform duration-700 ease-out ${
                hovered ? "scale-105" : "scale-100"
              }`}
            />
          )}

          {inViewport && !videoError && (
            <video
              ref={videoRef}
              src={item.videoSrc}
              poster={posterError ? undefined : item.thumbnail}
              muted
              loop
              playsInline
              preload="none"
              onError={() => setVideoError(true)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Top Pills */}
          <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/94 px-3 py-1 text-[11px] font-semibold text-[#111827] shadow-xs backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A36]" />
              <span>{badge}</span>
            </span>
            <span
              dir="ltr"
              className="rounded-full bg-white/94 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#111827] shadow-xs backdrop-blur-md"
            >
              {item.duration}
            </span>
          </div>

          {/* Center Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className={`flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 ${
                hovered
                  ? "scale-110 bg-[#FF5A36] text-[#111827] shadow-lg"
                  : "bg-white/94 text-[#111827] shadow-md backdrop-blur-md"
              }`}
            >
              <Play className="ms-0.5 h-5 w-5 fill-current" />
            </span>
          </div>
        </button>

        {/* Localized Title & Subtitle */}
        <div className="px-1.5 pt-4 text-start">
          <h3 className="font-[family-name:var(--font-display)] text-base leading-snug font-bold text-[#111827]">
            {title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Localized Tags */}
      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 px-1.5 pt-3 pb-1">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-0.5 text-[11px] font-medium text-[#4B5563]"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function ReelsSection() {
  const { lang, isRTL } = useLanguage();
  const [reelFilter, setReelFilter] = useState<ReelFilterKey>("all");
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [muted, setMuted] = useState(false);
  const [modalVideoError, setModalVideoError] = useState(false);

  const ExternalArrow = isRTL ? ArrowUpLeft : ArrowUpRight;
  const whatsappHref =
    lang === "ar" ? PROFILE.whatsappUrlAr : PROFILE.whatsappUrl;

  const filteredReels = useMemo(() => {
    if (reelFilter === "all") return PORTFOLIO_REELS;
    if (reelFilter === "ai") {
      return PORTFOLIO_REELS.filter((r) => r.subCategory === "AI Reels");
    }
    return PORTFOLIO_REELS.filter((r) => r.subCategory === "Filmed & Edited");
  }, [reelFilter]);

  const reelCounts = useMemo(
    () => ({
      all: PORTFOLIO_REELS.length,
      ai: PORTFOLIO_REELS.filter((r) => r.subCategory === "AI Reels").length,
      filmed: PORTFOLIO_REELS.filter((r) => r.subCategory === "Filmed & Edited")
        .length,
    }),
    []
  );

  useEffect(() => {
    if (!activeReel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveReel(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeReel]);

  const activeReelMeta = activeReel ? REEL_LOCALIZATION[activeReel.id] : null;

  return (
    <>
      <section
        id="reels"
        aria-labelledby="reels-heading"
        className="mx-auto max-w-[1320px] scroll-mt-24 px-5 pt-20 pb-12 sm:px-8 lg:px-12 lg:pt-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-4 text-start sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold text-[#C83A1A]">
              <Film className="h-4 w-4" />
              <span>{UI_COPY.reels.eyebrow[lang]}</span>
            </p>
            <h2
              id="reels-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#111827] sm:text-4xl"
            >
              {UI_COPY.reels.title[lang]}
            </h2>
          </div>
          <p className="text-sm font-medium text-[#4B5563]">
            {UI_COPY.reels.hint[lang]}
          </p>
        </motion.div>

        {/* Localized Reel Filter Pills (min-h-[44px] touch targets) */}
        <div
          role="tablist"
          aria-label={UI_COPY.reels.title[lang]}
          className="mb-10 flex flex-wrap gap-2.5"
        >
          {(
            [
              { key: "all", label: UI_COPY.reels.tabs.all[lang] },
              { key: "ai", label: UI_COPY.reels.tabs.ai[lang] },
              { key: "filmed", label: UI_COPY.reels.tabs.filmed[lang] },
            ] as { key: ReelFilterKey; label: string }[]
          ).map((tab) => {
            const active = reelFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setReelFilter(tab.key)}
                className={`relative min-h-[44px] rounded-xl border px-4 py-2.5 font-[family-name:var(--font-display)] text-sm font-bold transition-colors duration-200 ${
                  active
                    ? "border-[#FF5A36] text-[#111827]"
                    : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-slate-300 hover:text-[#111827]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="reels-tab-pill"
                    className="absolute inset-0 rounded-[11px] bg-[#FF5A36] shadow-xs"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">
                  {tab.label}{" "}
                  <span className="ms-1 text-xs opacity-80">
                    ({reelCounts[tab.key]})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* All 11 Reels Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filteredReels.map((reel) => (
            <ReelCard
              key={reel.id}
              item={reel}
              lang={lang}
              onSelect={(r) => {
                setModalVideoError(false);
                setActiveReel(r);
              }}
            />
          ))}
        </div>
      </section>

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReel(null)}
            role="dialog"
            aria-modal="true"
            aria-label={
              activeReelMeta ? activeReelMeta.title[lang] : activeReel.title
            }
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl md:flex-row"
            >
              <div className="relative mx-auto aspect-[9/16] h-[56vh] shrink-0 bg-slate-950 md:h-[84vh] md:max-h-[84vh]">
                {modalVideoError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-slate-300">
                    <ImageOff className="h-7 w-7 text-slate-400" />
                    <span>
                      {lang === "ar"
                        ? "تعذّر تشغيل ملف الفيديو حالياً"
                        : "Unable to play video right now"}
                    </span>
                  </div>
                ) : (
                  <video
                    key={activeReel.id}
                    src={activeReel.videoSrc}
                    poster={activeReel.thumbnail}
                    controls
                    autoPlay
                    loop
                    playsInline
                    muted={muted}
                    preload="metadata"
                    onError={() => setModalVideoError(true)}
                    className="h-full w-full object-contain"
                  />
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between overflow-y-auto p-6 text-start sm:p-8">
                <div>
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <span className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-semibold text-[#C83A1A]">
                      {activeReelMeta
                        ? activeReelMeta.badge[lang]
                        : activeReel.subCategory}{" "}
                      • {activeReel.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveReel(null)}
                      aria-label={
                        lang === "ar" ? "إغلاق مشغل الفيديو" : "Close video player"
                      }
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] text-[#111827] transition-colors hover:border-slate-300"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] sm:text-3xl">
                    {activeReelMeta
                      ? activeReelMeta.title[lang]
                      : activeReel.title}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                    {activeReelMeta
                      ? activeReelMeta.subtitle[lang]
                      : activeReel.subtitle}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {(activeReelMeta
                      ? activeReelMeta.tags[lang]
                      : activeReel.tags
                    ).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1 text-xs font-medium text-[#4B5563]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-6">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-pressed={!muted}
                    aria-label={
                      muted
                        ? lang === "ar"
                          ? "تشغيل الصوت"
                          : "Unmute video"
                        : lang === "ar"
                          ? "كتم الصوت"
                          : "Mute video"
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:border-slate-300"
                  >
                    {muted ? (
                      <VolumeX className="h-4 w-4 text-[#C83A1A]" />
                    ) : (
                      <Volume2 className="h-4 w-4 text-[#C83A1A]" />
                    )}
                    <span>
                      {muted
                        ? UI_COPY.reels.modalSoundOff[lang]
                        : UI_COPY.reels.modalSoundOn[lang]}
                    </span>
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF5A36] px-5 py-2.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] shadow-sm transition-all hover:bg-[#FF7152]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{UI_COPY.reels.modalCollabBtn[lang]}</span>
                    <ExternalArrow className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
