"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowUpLeft,
  Film,
  ImageOff,
  Loader2,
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
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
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
        if (!entry.isIntersecting) {
          videoRef.current?.pause();
          setIsPlaying(false);
          setIsBuffering(false);
        }
      },
      { rootMargin: "150px 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !inViewport || videoError) return;
    if (hovered) {
      setIsBuffering(true);
      vid.currentTime = 0;
      vid.play().catch(() => {
        setIsBuffering(false);
      });
    } else {
      vid.pause();
      setIsPlaying(false);
      setIsBuffering(false);
    }
  }, [hovered, inViewport, videoError]);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group relative flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-2xs transition-shadow duration-300 hover:border-slate-300 hover:shadow-md sm:rounded-2xl sm:p-3.5"
    >
      <div>
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={
            lang === "ar" ? `تشغيل فيديو: ${title}` : `Play reel: ${title}`
          }
          className="relative block aspect-[9/16] w-full overflow-hidden rounded-lg bg-[#F1F5F9] text-start sm:rounded-xl"
        >
          {/* Crisp Static Poster Placeholder */}
          {posterError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 text-center text-xs text-[#4B5563]">
              <ImageOff className="h-5 w-5 text-[#6B7280]" />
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
              decoding="async"
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 46vw, 31vw"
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
              onPlaying={() => {
                setIsPlaying(true);
                setIsBuffering(false);
              }}
              onWaiting={() => setIsBuffering(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => {
                setVideoError(true);
                setIsBuffering(false);
              }}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                hovered && isPlaying ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Top Pills — Compact on 2-col mobile so badges never collide */}
          <div className="absolute top-2 right-2 left-2 flex items-center justify-between gap-1.5 sm:top-3 sm:right-3 sm:left-3">
            <span className="inline-flex max-w-[68%] items-center gap-1 truncate rounded-full bg-white/94 px-2 py-0.5 text-[10px] font-semibold text-[#111827] shadow-xs backdrop-blur-md sm:max-w-[74%] sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A36]" />
              <span className="truncate">{badge}</span>
            </span>
            <span
              dir="ltr"
              className="shrink-0 rounded-full bg-white/94 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#111827] shadow-xs backdrop-blur-md sm:px-2.5 sm:py-1 sm:text-[11px]"
            >
              {item.duration}
            </span>
          </div>

          {/* Center Play / Buffering Indicator */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 sm:h-14 sm:w-14 ${
                hovered && isPlaying
                  ? "scale-90 bg-white/80 text-[#111827] opacity-0 group-focus-visible:opacity-100"
                  : hovered
                    ? "scale-110 bg-[#FF5A36] text-[#111827] shadow-lg"
                    : "bg-white/94 text-[#111827] shadow-md backdrop-blur-md"
              }`}
            >
              {hovered && isBuffering && !isPlaying ? (
                <Loader2 className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
              ) : (
                <Play className="ms-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" />
              )}
            </span>
          </div>
        </button>

        {/* Localized Title & Desktop Subtitle */}
        <div className="px-1 pt-2.5 text-start sm:px-1.5 sm:pt-4">
          <h3 className="line-clamp-2 font-[family-name:var(--font-display)] text-xs leading-snug font-bold text-[#111827] sm:text-base">
            {title}
          </h3>
          <p className="mt-1.5 hidden text-sm leading-relaxed text-[#4B5563] sm:block">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Localized Tags (Compact on desktop/tablet, hidden on narrow 2-col mobile to keep cards clean) */}
      <div className="mt-4 hidden flex-wrap gap-1.5 border-t border-slate-100 px-1.5 pt-3 pb-1 sm:flex">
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
  const [modalVideoReady, setModalVideoReady] = useState(false);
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
        className="mx-auto max-w-[1320px] scroll-mt-20 px-4 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 lg:pt-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex flex-col justify-between gap-3 text-start sm:mb-8 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-1.5 inline-flex items-center gap-2 text-xs font-semibold text-[#C83A1A] sm:mb-2">
              <Film className="h-4 w-4" />
              <span>{UI_COPY.reels.eyebrow[lang]}</span>
            </p>
            <h2
              id="reels-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] sm:text-4xl"
            >
              {UI_COPY.reels.title[lang]}
            </h2>
          </div>
          <p className="text-xs font-medium text-[#4B5563] sm:text-sm">
            {UI_COPY.reels.hint[lang]}
          </p>
        </motion.div>

        {/* Localized Reel Filter Pills (min-h-[44px] touch targets) */}
        <div
          role="tablist"
          aria-label={UI_COPY.reels.title[lang]}
          className="mb-7 flex flex-wrap gap-2 sm:mb-10 sm:gap-2.5"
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
                className={`relative min-h-[44px] rounded-xl border px-3.5 py-2 font-[family-name:var(--font-display)] text-xs font-bold transition-colors duration-200 sm:px-4 sm:py-2.5 sm:text-sm ${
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

        {/* Crisp 2-Column Mobile Grid (grid-cols-2 gap-3) -> 3-Column Desktop Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {filteredReels.map((reel) => (
            <ReelCard
              key={reel.id}
              item={reel}
              lang={lang}
              onSelect={(r) => {
                setModalVideoError(false);
                setModalVideoReady(false);
                setActiveReel(r);
              }}
            />
          ))}
        </div>
      </section>

      {/* Mobile-Friendly Video Player Modal (max-h-[85dvh]) */}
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
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[85dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl md:flex-row"
            >
              {/* Floating Close Button on Mobile Top-End so it's always reachable */}
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label={
                  lang === "ar" ? "إغلاق مشغل الفيديو" : "Close video player"
                }
                className="absolute top-3 end-3 z-30 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-slate-900/75 text-white backdrop-blur-md transition-colors hover:bg-slate-900 md:hidden"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative mx-auto aspect-[9/16] h-[48dvh] shrink-0 overflow-hidden bg-slate-950 sm:h-[54dvh] md:h-[82dvh] md:max-h-[82dvh]">
                {!modalVideoReady && !modalVideoError && (
                  <Image
                    src={activeReel.thumbnail}
                    alt=""
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="380px"
                    className="object-contain"
                  />
                )}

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
                    onCanPlay={() => setModalVideoReady(true)}
                    onPlaying={() => setModalVideoReady(true)}
                    onError={() => setModalVideoError(true)}
                    className="relative z-10 h-full w-full object-contain"
                  />
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between overflow-y-auto p-4 text-start sm:p-8">
                <div>
                  <div className="mb-3 flex items-start justify-between gap-4 sm:mb-5">
                    <span className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1 text-xs font-semibold text-[#C83A1A]">
                      {activeReelMeta
                        ? activeReelMeta.badge[lang]
                        : activeReel.subCategory}{" "}
                      • {activeReel.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveReel(null)}
                      aria-label={
                        lang === "ar"
                          ? "إغلاق مشغل الفيديو"
                          : "Close video player"
                      }
                      className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] text-[#111827] transition-colors hover:border-slate-300 md:flex"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827] sm:text-3xl">
                    {activeReelMeta
                      ? activeReelMeta.title[lang]
                      : activeReel.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563] sm:mt-3 sm:text-base">
                    {activeReelMeta
                      ? activeReelMeta.subtitle[lang]
                      : activeReel.subtitle}
                  </p>

                  <div className="mt-3 hidden flex-wrap gap-2 sm:mt-6 sm:flex">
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

                <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#E5E7EB] pt-4 sm:mt-8 sm:gap-3 sm:pt-6">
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
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-slate-300"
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
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#FF5A36] px-4 py-2 font-[family-name:var(--font-display)] text-xs font-bold text-[#111827] shadow-sm transition-all hover:bg-[#FF7152] sm:flex-none sm:px-5 sm:text-sm"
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
