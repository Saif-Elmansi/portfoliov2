"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang } = useLanguage();

  useEffect(() => {
    console.error("Portfolio application error:", error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-5 py-20 text-center">
      <div className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm sm:p-10">
        <span className="inline-flex rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-1 text-xs font-semibold text-[#C83A1A]">
          {lang === "ar" ? "حدث خطأ غير متوقع" : "Unexpected Error"}
        </span>

        <h1 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] sm:text-3xl">
          {lang === "ar"
            ? "عذراً، تعذّر تحميل هذا القسم"
            : "Something went wrong"}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
          {lang === "ar"
            ? "يمكنك إعادة المحاولة الآن أو العودة إلى الصفحة الرئيسية."
            : "Please try refreshing this view or return to the main portfolio page."}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#FF5A36] px-6 py-2.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] shadow-sm transition-colors hover:bg-[#FF7152]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{lang === "ar" ? "إعادة المحاولة" : "Try Again"}</span>
          </button>

          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-5 py-2.5 font-[family-name:var(--font-display)] text-sm font-semibold text-[#111827] transition-colors hover:border-slate-300"
          >
            <Home className="h-4 w-4" />
            <span>{lang === "ar" ? "الرئيسية" : "Back to Home"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
