"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { UI_COPY } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";

// All 32 dedicated lightweight WebP thumbnails from public/portfolio/archive/
const ARCHIVE_TILES: string[] = Array.from(
  { length: 32 },
  (_, idx) =>
    `/portfolio/archive/archive-${String(idx + 1).padStart(2, "0")}.webp`
);

export function ArchiveCollageSection() {
  const { lang, isRTL } = useLanguage();
  const ExternalArrow = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      aria-label={UI_COPY.archive.badge[lang]}
      className="mx-auto max-w-[1320px] px-4 pt-14 pb-6 sm:px-8 sm:pt-20 sm:pb-8 lg:px-12 lg:pt-24"
    >
      {/* Flex-centered container with absolute mosaic background so narrow 360px screens never clip text */}
      <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white px-3.5 py-7 shadow-sm sm:min-h-[430px] sm:rounded-3xl sm:p-8">
        {/* Dedicated Unseen Archive WebP Mosaic Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-4 gap-1.5 p-2.5 opacity-60 select-none sm:grid-cols-8 sm:gap-2.5 sm:p-4"
        >
          {ARCHIVE_TILES.map((thumb) => (
            <div
              key={thumb}
              className="relative h-full w-full overflow-hidden rounded-md bg-[#F1F5F9] sm:rounded-lg"
            >
              <Image
                src={thumb}
                alt=""
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 22vw, 11vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Subtle Fade & Soft Blur Over the Collage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 backdrop-blur-[1.5px]"
          style={{
            background:
              "radial-gradient(circle at center, rgba(248, 249, 250, 0.88) 0%, rgba(248, 249, 250, 0.55) 60%, rgba(248, 249, 250, 0.25) 100%)",
          }}
        />

        {/* Centered Glassmorphic Card — Balanced padding & typography for 360px–430px mobile */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-2xl rounded-2xl border border-white/85 bg-white/92 p-5 text-center shadow-xl ring-1 ring-[#E5E7EB] backdrop-blur-xl sm:p-9"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA]/95 px-3 py-1 text-[11px] font-semibold text-[#C83A1A] sm:px-3.5 sm:text-xs">
            <span>{UI_COPY.archive.badge[lang]}</span>
          </span>

          <p className="mt-3.5 font-[family-name:var(--font-display)] text-[15px] leading-relaxed font-semibold text-[#111827] sm:mt-4 sm:text-xl">
            {UI_COPY.archive.caption[lang]}
          </p>

          <div className="mt-5 flex justify-center sm:mt-6">
            <a
              href={UI_COPY.archive.whatsappUrl[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A36] px-5 py-2.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF7152] hover:shadow-md active:scale-[0.98] sm:w-auto sm:px-6"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>{UI_COPY.archive.cta[lang]}</span>
              <ExternalArrow className="h-4 w-4 shrink-0 opacity-80" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
