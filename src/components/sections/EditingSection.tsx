"use client";

import React from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { UI_COPY } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export function EditingSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="editing"
      aria-labelledby="editing-heading"
      className="mx-auto max-w-[1320px] scroll-mt-20 px-4 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 lg:pt-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 max-w-3xl text-start"
      >
        <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold text-[#C83A1A]">
          <SlidersHorizontal className="h-4 w-4" />
          <span>{UI_COPY.editing.eyebrow[lang]}</span>
        </p>
        <h2
          id="editing-heading"
          className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] sm:text-4xl"
        >
          {UI_COPY.editing.title[lang]}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          {UI_COPY.editing.description[lang]}
        </p>
      </motion.div>

      <BeforeAfterSlider />
    </section>
  );
}
