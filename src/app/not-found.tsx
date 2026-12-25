"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { lang, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-5 py-20 text-center">
      <div className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm sm:p-10">
        <p className="font-mono text-sm font-bold text-[#C83A1A]">404</p>

        <h1 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] sm:text-3xl">
          {lang === "ar" ? "الصفحة غير موجودة" : "Page Not Found"}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          {lang === "ar"
            ? "الرابط الذي تبحث عنه غير متاح حالياً. يمكنك استعراض كافة الأعمال من الصفحة الرئيسية."
            : "The link you followed doesn't exist or has moved. You can browse all photography and reels on the main page."}
        </p>

        <div className="mt-7 flex justify-center">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#FF5A36] px-6 py-2.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] shadow-sm transition-colors hover:bg-[#FF7152]"
          >
            <ArrowIcon className="h-4 w-4" />
            <span>
              {lang === "ar" ? "العودة لمعرض الأعمال" : "Back to Portfolio"}
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
