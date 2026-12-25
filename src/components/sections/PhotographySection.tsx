"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Maximize2,
  Plus,
  X,
} from "lucide-react";
import {
  UI_COPY,
  CAFE_FOOD_PHOTO_IDS,
  FEATURED_PHOTO_ORDER,
  type PhotoItem,
} from "@/data/portfolioData";
import { PORTFOLIO_PHOTOS } from "@/data/photoManifest.generated";
import { useLanguage, type Locale } from "@/context/LanguageContext";

type PhotoFilterKey =
  | "all"
  | "products"
  | "cafesFood"
  | "events"
  | "interiors"
  | "weddings";

const PHOTO_PAGE_SIZE = 12;

function getPhotoDisplayCategory(
  photo: PhotoItem,
  lang: Locale
): { key: Exclude<PhotoFilterKey, "all">; label: string } {
  if (CAFE_FOOD_PHOTO_IDS.has(photo.id)) {
    return {
      key: "cafesFood",
      label: UI_COPY.photography.filters.cafesFood[lang],
    };
  }
  switch (photo.category) {
    case "Products":
      return {
        key: "products",
        label: UI_COPY.photography.filters.products[lang],
      };
    case "Events":
      return {
        key: "events",
        label: UI_COPY.photography.filters.events[lang],
      };
    case "Furniture & Interiors":
      return {
        key: "interiors",
        label: UI_COPY.photography.filters.interiors[lang],
      };
    case "Weddings":
      return {
        key: "weddings",
        label: UI_COPY.photography.filters.weddings[lang],
      };
  }
}

function getPhotoLocalizedTitle(photo: PhotoItem, lang: Locale): string {
  const num = photo.id.split("-").pop() || "01";
  if (CAFE_FOOD_PHOTO_IDS.has(photo.id)) {
    return lang === "ar"
      ? `تصوير كافيهات وحلويات ${num}`
      : `Cafe & Dessert ${num}`;
  }
  switch (photo.category) {
    case "Products":
      return lang === "ar" ? `تصوير منتجات ${num}` : `Product Shot ${num}`;
    case "Events":
      return lang === "ar" ? `تغطية فعالية ${num}` : `Event Frame ${num}`;
    case "Furniture & Interiors":
      return lang === "ar" ? `تصوير ديكور وأثاث ${num}` : `Interior Shot ${num}`;
    case "Weddings":
      return lang === "ar" ? `تصوير زفاف ${num}` : `Wedding Portrait ${num}`;
  }
}

function getPhotoDescriptiveAlt(photo: PhotoItem, lang: Locale): string {
  const num = photo.id.split("-").pop() || "01";
  if (CAFE_FOOD_PHOTO_IDS.has(photo.id)) {
    return lang === "ar"
      ? `تصوير فوتوغرافي تجاري للحلويات والكافيهات بعدسة سيف محمد — لقطة ${num}`
      : `Commercial cafe and dessert photography by Saif Mohamed — Frame ${num}`;
  }
  switch (photo.category) {
    case "Products":
      return lang === "ar"
        ? `تصوير منتجات تجاري بإضاءة استوديو بعدسة سيف محمد — لقطة ${num}`
        : `Commercial studio product photography by Saif Mohamed — Frame ${num}`;
    case "Events":
      return lang === "ar"
        ? `تغطية وتصوير إيفنتات ومعارض بعدسة سيف محمد — لقطة ${num}`
        : `Live event and conference photography by Saif Mohamed — Frame ${num}`;
    case "Furniture & Interiors":
      return lang === "ar"
        ? `تصوير ديكور داخلي وأثاث عصري بعدسة سيف محمد — لقطة ${num}`
        : `Interior design and furniture showcase photography by Saif Mohamed — Frame ${num}`;
    case "Weddings":
      return lang === "ar"
        ? `تصوير حفلات زفاف وبورتريه بعدسة سيف محمد — لقطة ${num}`
        : `Wedding and portrait photography by Saif Mohamed — Frame ${num}`;
  }
}

export function PhotographySection() {
  const { lang, isRTL } = useLanguage();
  const [photoFilter, setPhotoFilter] = useState<PhotoFilterKey>("all");
  const [visibleCount, setVisibleCount] = useState(PHOTO_PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const orderedPhotos = useMemo(() => {
    const priorityRank = new Map(
      FEATURED_PHOTO_ORDER.map((id, index) => [id, index])
    );
    return [...PORTFOLIO_PHOTOS].sort((a, b) => {
      const rA = priorityRank.has(a.id) ? priorityRank.get(a.id)! : 999;
      const rB = priorityRank.has(b.id) ? priorityRank.get(b.id)! : 999;
      if (rA !== rB) return rA - rB;
      return 0;
    });
  }, []);

  const filteredPhotos = useMemo(() => {
    if (photoFilter === "all") return orderedPhotos;
    return orderedPhotos.filter(
      (p) => getPhotoDisplayCategory(p, lang).key === photoFilter
    );
  }, [orderedPhotos, photoFilter, lang]);

  const photoCounts = useMemo(() => {
    const counts: Record<PhotoFilterKey, number> = {
      all: orderedPhotos.length,
      products: 0,
      cafesFood: 0,
      events: 0,
      interiors: 0,
      weddings: 0,
    };
    orderedPhotos.forEach((p) => {
      const key = getPhotoDisplayCategory(p, "en").key;
      counts[key] += 1;
    });
    return counts;
  }, [orderedPhotos]);

  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  const remaining = filteredPhotos.length - visiblePhotos.length;

  const handlePhotoFilterChange = (next: PhotoFilterKey) => {
    setPhotoFilter(next);
    setVisibleCount(PHOTO_PAGE_SIZE);
  };

  const stepLightbox = useCallback(
    (dir: 1 | -1) => {
      setLightboxIndex((prev) => {
        if (prev === null) return prev;
        const n = filteredPhotos.length;
        return (prev + dir + n) % n;
      });
    },
    [filteredPhotos.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") stepLightbox(isRTL ? -1 : 1);
      if (e.key === "ArrowLeft") stepLightbox(isRTL ? 1 : -1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, stepLightbox, isRTL]);

  const currentPhoto: PhotoItem | null =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  const neighborPhotos: PhotoItem[] =
    lightboxIndex === null || filteredPhotos.length < 2
      ? []
      : [
          filteredPhotos[(lightboxIndex + 1) % filteredPhotos.length],
          filteredPhotos[
            (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
          ],
        ];

  return (
    <>
      <section
        id="photography"
        aria-labelledby="photography-heading"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-4 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 lg:pt-28"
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
              <Camera className="h-4 w-4" />
              <span>{UI_COPY.photography.eyebrow[lang]}</span>
            </p>
            <h2
              id="photography-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#111827] sm:text-4xl"
            >
              {UI_COPY.photography.title[lang]}
            </h2>
          </div>
          <p className="text-sm font-medium text-[#4B5563]">
            {UI_COPY.photography.hint[lang]}
          </p>
        </motion.div>

        {/* Localized Photography Filter Pills (min-h-[44px] touch targets) */}
        <div
          role="tablist"
          aria-label={UI_COPY.photography.title[lang]}
          className="mb-10 flex flex-wrap gap-2.5"
        >
          {(
            [
              { key: "all", label: UI_COPY.photography.filters.all[lang] },
              {
                key: "products",
                label: UI_COPY.photography.filters.products[lang],
              },
              {
                key: "cafesFood",
                label: UI_COPY.photography.filters.cafesFood[lang],
              },
              {
                key: "events",
                label: UI_COPY.photography.filters.events[lang],
              },
              {
                key: "interiors",
                label: UI_COPY.photography.filters.interiors[lang],
              },
              {
                key: "weddings",
                label: UI_COPY.photography.filters.weddings[lang],
              },
            ] as { key: PhotoFilterKey; label: string }[]
          ).map((tab) => {
            const active = photoFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handlePhotoFilterChange(tab.key)}
                className={`relative min-h-[44px] rounded-xl border px-3.5 py-2 font-[family-name:var(--font-display)] text-xs font-bold transition-colors duration-200 sm:px-4 sm:py-2.5 sm:text-sm ${
                  active
                    ? "border-[#FF5A36] text-[#111827]"
                    : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-slate-300 hover:text-[#111827]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="photos-tab-pill"
                    className="absolute inset-0 rounded-[11px] bg-[#FF5A36] shadow-xs"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">
                  {tab.label}{" "}
                  <span className="ms-1 text-xs opacity-80">
                    ({photoCounts[tab.key]})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry Columns */}
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
          {visiblePhotos.map((photo, index) => {
            const catMeta = getPhotoDisplayCategory(photo, lang);
            const photoTitle = getPhotoLocalizedTitle(photo, lang);
            const photoAlt = getPhotoDescriptiveAlt(photo, lang);
            const isBroken = Boolean(brokenIds[photo.id]);

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index % PHOTO_PAGE_SIZE, 6) * 0.03,
                }}
                className="mb-6 break-inside-avoid"
              >
                <motion.button
                  whileHover={{ y: -3 }}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={
                    lang === "ar"
                      ? `عرض صورة ${photoTitle} بالحجم الكامل`
                      : `View ${photoTitle} full screen`
                  }
                  className="group relative block w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2.5 text-start shadow-2xs transition-shadow duration-300 hover:border-slate-300 hover:shadow-md"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-xl bg-[#F1F5F9] ${photo.aspectClass}`}
                  >
                    {isBroken ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-4 text-center text-xs text-[#4B5563]">
                        <ImageOff className="h-5 w-5 text-[#6B7280]" />
                        <span>{photoTitle}</span>
                      </div>
                    ) : (
                      <Image
                        src={photo.image}
                        alt={photoAlt}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, (max-width: 1280px) 31vw, 23vw"
                        onError={() =>
                          setBrokenIds((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/94 text-[#111827] opacity-0 shadow-sm backdrop-blur-md transition-all duration-200 group-hover:text-[#C83A1A] group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-1 pt-2.5 pb-0.5">
                    <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#111827]">
                      {photoTitle}
                    </span>
                    <span className="shrink-0 rounded-md bg-[#F8F9FA] px-2 py-0.5 text-xs font-medium text-[#4B5563]">
                      {catMeta.label}
                    </span>
                  </div>
                </motion.button>
              </motion.figure>
            );
          })}
        </div>

        {/* Incremental Load More */}
        <div className="mt-8 flex flex-col items-center gap-3.5">
          <p className="text-sm font-medium text-[#4B5563]">
            {UI_COPY.photography.showing[lang](
              visiblePhotos.length,
              filteredPhotos.length
            )}
          </p>
          {remaining > 0 && (
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => setVisibleCount((c) => c + PHOTO_PAGE_SIZE)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-7 py-3 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] shadow-2xs transition-colors hover:border-[#FF5A36] hover:bg-[#FF5A36] hover:shadow-md"
            >
              <Plus className="h-4 w-4" />
              <span>
                {UI_COPY.photography.loadMore[lang](
                  Math.min(PHOTO_PAGE_SIZE, remaining)
                )}
              </span>
            </motion.button>
          )}
        </div>
      </section>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {currentPhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={getPhotoDescriptiveAlt(currentPhoto, lang)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#F8F9FA]/95 backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={
                lang === "ar" ? "إغلاق عارض الصور" : "Close photo lightbox"
              }
              className="absolute top-5 end-5 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] shadow-sm transition-colors hover:border-[#FF5A36] hover:text-[#C83A1A]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(-1);
              }}
              aria-label={lang === "ar" ? "الصورة السابقة" : "Previous photo"}
              className="absolute bottom-16 start-4 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] shadow-sm transition-colors hover:border-[#FF5A36] hover:text-[#C83A1A] sm:top-1/2 sm:bottom-auto sm:start-6 sm:-translate-y-1/2"
            >
              {isRTL ? (
                <ChevronRight className="h-5 w-5" />
              ) : (
                <ChevronLeft className="h-5 w-5" />
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(1);
              }}
              aria-label={lang === "ar" ? "الصورة التالية" : "Next photo"}
              className="absolute bottom-16 end-4 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] shadow-sm transition-colors hover:border-[#FF5A36] hover:text-[#C83A1A] sm:top-1/2 sm:bottom-auto sm:end-6 sm:-translate-y-1/2"
            >
              {isRTL ? (
                <ChevronLeft className="h-5 w-5" />
              ) : (
                <ChevronRight className="h-5 w-5" />
              )}
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhoto.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative mb-12 h-[66dvh] w-[calc(100vw-1.5rem)] max-w-6xl rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-xl sm:mb-0 sm:h-[74dvh] sm:w-[calc(100vw-9rem)] sm:p-3"
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#F8F9FA]">
                  <Image
                    src={currentPhoto.image}
                    alt={getPhotoDescriptiveAlt(currentPhoto, lang)}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute right-0 bottom-5 left-0 px-4 text-center">
              <span className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-xs font-semibold text-[#111827] shadow-xs sm:text-sm">
                <span className="text-[#C83A1A]">
                  {getPhotoDisplayCategory(currentPhoto, lang).label}
                </span>
                <span className="text-slate-300">•</span>
                <span>{getPhotoLocalizedTitle(currentPhoto, lang)}</span>
                <span className="text-slate-300">•</span>
                <span dir="ltr" className="text-[#4B5563]">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </span>
            </div>

            {/* Neighbor preloading for instant keyboard arrow stepping */}
            <div className="hidden" aria-hidden="true">
              {neighborPhotos.map((p) => (
                <Image
                  key={p.id}
                  src={p.image}
                  alt=""
                  width={p.width}
                  height={p.height}
                  loading="lazy"
                  decoding="async"
                  sizes="95vw"
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
