"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ImageOff, MoveHorizontal, SlidersHorizontal } from "lucide-react";
import { EDITING_COMPARISONS, UI_COPY } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";

export function BeforeAfterSlider() {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [imgError, setImgError] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeItem = EDITING_COMPARISONS[activeIndex];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.max(
      4,
      Math.min(96, ((clientX - rect.left) / rect.width) * 100)
    );
    setPosition(pct);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {}
      setDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <div className="space-y-6">
      {/* Switchable Retouching Examples with Smooth Active Tab Indicator */}
      <div
        role="tablist"
        aria-label={UI_COPY.editing.title[lang]}
        className="flex flex-wrap gap-2.5"
      >
        {EDITING_COMPARISONS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveIndex(idx);
                setPosition(50);
                setImgError(false);
              }}
              className={`relative min-h-[44px] rounded-xl border px-3.5 py-2 font-[family-name:var(--font-display)] text-xs font-bold transition-colors duration-200 sm:px-4 sm:py-2.5 sm:text-sm ${
                isSelected
                  ? "border-[#FF5A36] text-[#111827]"
                  : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-slate-300 hover:text-[#111827]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="editing-active-pill"
                  className="absolute inset-0 rounded-[11px] bg-[#FF5A36] shadow-xs"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-10">{item.title[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Main Comparison Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-sm sm:p-5"
      >
        <div
          ref={containerRef}
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label={`${activeItem.title[lang]} — ${UI_COPY.editing.dragHint[lang]}`}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% before / ${100 - Math.round(position)}% after`}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-full cursor-ew-resize overflow-hidden rounded-xl bg-[#F1F5F9] select-none touch-none ${activeItem.aspectClass} max-h-[600px]`}
        >
          {imgError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-[#4B5563]">
              <ImageOff className="h-6 w-6 text-[#6B7280]" />
              <span>
                {lang === "ar"
                  ? "تعذّر تحميل صورة المقارنة"
                  : "Comparison preview unavailable"}
              </span>
            </div>
          ) : (
            <>
              {/* Base Layer (Right side): AFTER — Hand-Retouched & Color-Graded */}
              <Image
                src={activeItem.afterImage}
                alt={`${activeItem.title[lang]} — ${UI_COPY.editing.afterLabel[lang]}`}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 1100px"
                onError={() => setImgError(true)}
                className="pointer-events-none object-cover"
              />

              {/* Clipped Top Layer (Left side): BEFORE — Raw Camera Frame */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  clipPath: `inset(0 ${100 - position}% 0 0)`,
                }}
              >
                <Image
                  src={activeItem.beforeImage}
                  alt={`${activeItem.title[lang]} — ${UI_COPY.editing.beforeLabel[lang]}`}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1024px) 100vw, 1100px"
                  onError={() => setImgError(true)}
                  className="pointer-events-none object-cover"
                />
              </div>

              {/* Left Badge: BEFORE */}
              <div className="pointer-events-none absolute top-2.5 left-2.5 z-10 max-w-[44%] truncate rounded-full bg-[#111827]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md sm:top-3.5 sm:left-3.5 sm:max-w-none sm:px-3.5 sm:py-1.5 sm:text-xs">
                {UI_COPY.editing.beforeLabel[lang]}
              </div>

              {/* Right Badge: AFTER */}
              <div className="pointer-events-none absolute top-2.5 right-2.5 z-10 inline-flex max-w-[48%] items-center gap-1 rounded-full bg-[#FF5A36] px-2.5 py-1 text-[10px] font-bold text-[#111827] shadow-sm sm:top-3.5 sm:right-3.5 sm:max-w-none sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-xs">
                <SlidersHorizontal className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                <span className="truncate">
                  {UI_COPY.editing.afterLabel[lang]}
                </span>
              </div>

              {/* Vertical Divider Line & Drag Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-0.5 bg-white shadow-[0_0_12px_rgba(17,24,39,0.45)]"
                style={{ left: `${position}%` }}
              >
                <div
                  className={`absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FF5A36] text-[#111827] shadow-lg transition-transform duration-150 ${
                    dragging ? "scale-110" : "scale-100"
                  }`}
                >
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom Metadata & Manual Editing Tools */}
        <div className="mt-4 flex flex-col justify-between gap-4 px-1 pt-1 text-start sm:flex-row sm:items-center">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              {activeItem.title[lang]}
            </h3>
            <p className="mt-1 text-base leading-relaxed text-[#4B5563]">
              {activeItem.subtitle[lang]}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {activeItem.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1.5 text-xs font-semibold text-[#111827]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
