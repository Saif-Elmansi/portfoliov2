"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Aperture,
  Clapperboard,
  Wand2,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { CAPABILITY_COLUMNS, UI_COPY } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { CrosshairCorners } from "@/components/CrosshairCorners";

const CARD_ICONS: Record<string, LucideIcon> = {
  "adobe-editing": Wand2,
  "ai-video-audio": Clapperboard,
  "prompt-llm-integration": Workflow,
  "camera-systems": Aperture,
};

export function CapabilitiesSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-[1320px] scroll-mt-20 px-4 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 lg:pt-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 max-w-3xl text-start"
      >
        <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold text-[#C83A1A]">
          <Aperture className="h-4 w-4 text-[#FF5A36]" />
          <span>{UI_COPY.skills.eyebrow[lang]}</span>
        </p>
        <h2
          id="skills-heading"
          className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] sm:text-4xl"
        >
          {UI_COPY.skills.title[lang]}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          {UI_COPY.skills.subtitle[lang]}
        </p>
      </motion.div>

      {/* Balanced 2x2 Responsive Grid (2 columns on desktop/tablet, 1 on mobile) */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        {CAPABILITY_COLUMNS.map((col, idx) => {
          const ColIcon = CARD_ICONS[col.id] ?? Aperture;

          return (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.42, delay: idx * 0.05 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-7 text-start shadow-2xs transition-shadow hover:border-slate-300 hover:shadow-md sm:p-8"
            >
              <CrosshairCorners />

              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
                    {col.title[lang]}
                  </h3>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] text-[#FF5A36]">
                    <ColIcon className="h-5 w-5" />
                  </div>
                </div>

                <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                  {col.description[lang]}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {col.tools.map((tool, tIdx) => (
                    <li
                      key={tIdx}
                      className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2 text-sm font-semibold text-[#111827] transition-colors group-hover:border-slate-300"
                    >
                      {tool[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
