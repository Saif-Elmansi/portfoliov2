"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Copy,
  Check,
  Send,
  MessageCircle,
  ArrowUpRight,
  ArrowUpLeft,
  AlertCircle,
} from "lucide-react";
import { PROFILE, UI_COPY } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,20}$/;

function sanitizeInput(raw: string, maxLen: number): string {
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

interface FormErrors {
  name?: string;
  contact?: string;
  details?: string;
}

export function ContactFooter() {
  const { lang, isRTL } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    contact: "",
    details: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;
  const directWhatsappUrl =
    lang === "ar" ? PROFILE.whatsappUrlAr : PROFILE.whatsappUrl;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const validateAndSanitize = () => {
    const cleanName = sanitizeInput(formState.name, 80);
    const cleanContact = sanitizeInput(formState.contact, 100);
    const cleanDetails = sanitizeInput(formState.details, 1200);

    const nextErrors: FormErrors = {};

    if (cleanName.length < 2) {
      nextErrors.name =
        lang === "ar"
          ? "يرجى إدخال الاسم (حرفين على الأقل)."
          : "Please enter your name (at least 2 characters).";
    }

    if (!EMAIL_RE.test(cleanContact) && !PHONE_RE.test(cleanContact)) {
      nextErrors.contact =
        lang === "ar"
          ? "يرجى إدخال رقم هاتف صحيح أو بريد إلكتروني صالح."
          : "Please enter a valid phone number or email address.";
    }

    if (cleanDetails.length < 5) {
      nextErrors.details =
        lang === "ar"
          ? "يرجى كتابة نبذة قصيرة عن المشروع (٥ أحرف على الأقل)."
          : "Please share a short message (at least 5 characters).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return null;

    return { cleanName, cleanContact, cleanDetails };
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = validateAndSanitize();
    if (!valid) return;

    const msg =
      lang === "ar"
        ? `أهلاً سيف، معك ${valid.cleanName}.\nوسيلة التواصل: ${valid.cleanContact}\nتفاصيل التعاون:\n${valid.cleanDetails}`
        : `Hi Saif, I'm ${valid.cleanName}.\nContact: ${valid.cleanContact}\nMessage:\n${valid.cleanDetails}`;

    window.open(
      `https://wa.me/201110240042?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleEmailFallback = () => {
    const valid = validateAndSanitize();
    if (!valid) return;

    const subject = encodeURIComponent(
      lang === "ar"
        ? `رسالة من ${valid.cleanName}`
        : `Message from ${valid.cleanName}`
    );
    const body = encodeURIComponent(
      `Name: ${valid.cleanName}\nContact: ${valid.cleanContact}\n\n${valid.cleanDetails}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      className="relative z-10 mt-16 scroll-mt-20 border-t border-[#E5E7EB] bg-white"
    >
      <div className="mx-auto max-w-[1320px] px-5 pt-20 pb-14 sm:px-8 lg:px-12 lg:pt-24">
        {/* Top Collaboration Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[#E5E7EB] pb-12 lg:flex-row lg:items-end"
        >
          <div className="text-start">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-semibold text-[#4B5563]">
              <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
              <span>{UI_COPY.contact.badge[lang]}</span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#111827] sm:text-5xl">
              {UI_COPY.contact.title[lang]}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4B5563]">
              {UI_COPY.contact.subtitle[lang]}
            </p>
          </div>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FF5A36] px-7 py-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827] shadow-sm transition-colors hover:bg-[#FF7152] hover:shadow-md"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{UI_COPY.contact.whatsappCta[lang]}</span>
            <ArrowIcon className="h-4 w-4" />
          </motion.a>
        </motion.div>

        {/* Two-Column Grid: Direct Coordinates + Validated 3-Field Form */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            {/* WhatsApp / Phone Card */}
            <motion.a
              whileHover={{ y: -2 }}
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-5 transition-colors hover:border-[#FF5A36]/50 hover:bg-white hover:shadow-sm"
            >
              <div className="flex items-start gap-3.5 text-start">
                <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#C83A1A]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#4B5563]">
                    {UI_COPY.contact.phoneLabel[lang]}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#111827] transition-colors group-hover:text-[#C83A1A]"
                  >
                    {PROFILE.phoneDisplay}
                  </p>
                </div>
              </div>
              <ArrowIcon className="h-5 w-5 text-[#4B5563] transition-colors group-hover:text-[#C83A1A]" />
            </motion.a>

            {/* Email Card */}
            <motion.div
              whileHover={{ y: -2 }}
              className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-5 transition-colors hover:border-slate-300 hover:bg-white hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 text-start">
                  <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#C83A1A]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#4B5563]">
                      {UI_COPY.contact.emailLabel[lang]}
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      dir="ltr"
                      className="mt-1 block font-[family-name:var(--font-display)] text-base font-bold text-[#111827] transition-colors hover:text-[#C83A1A] sm:text-lg"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    lang === "ar"
                      ? "نسخ البريد الإلكتروني"
                      : "Copy email address"
                  }
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#4B5563] transition-colors hover:border-slate-300 hover:text-[#111827]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C83A1A]" />
                      <span>{UI_COPY.contact.copiedBtn[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{UI_COPY.contact.copyBtn[lang]}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Location Card */}
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 text-start">
                  <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#C83A1A]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#4B5563]">
                      {UI_COPY.contact.locationLabel[lang]}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                      {PROFILE.location[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Validated & Sanitized 3-Field Form */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="mb-6 flex items-center justify-between border-b border-[#E5E7EB] pb-4">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                {UI_COPY.contact.formTitle[lang]}
              </h3>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#4B5563] ring-1 ring-[#E5E7EB]">
                {UI_COPY.contact.formNote[lang]}
              </span>
            </div>

            <form
              onSubmit={handleWhatsAppSubmit}
              noValidate
              className="space-y-5 text-start"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="mb-2 block text-xs font-semibold text-[#4B5563]"
                  >
                    {UI_COPY.contact.nameLabel[lang]}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    value={formState.name}
                    onChange={(e) => {
                      setFormState((s) => ({ ...s, name: e.target.value }));
                      if (errors.name)
                        setErrors((er) => ({ ...er, name: undefined }));
                    }}
                    placeholder={UI_COPY.contact.namePlaceholder[lang]}
                    className="min-h-[48px] w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-base text-[#111827] placeholder-[#6B7280] transition-colors focus:border-[#FF5A36] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="err-name"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C83A1A]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="mb-2 block text-xs font-semibold text-[#4B5563]"
                  >
                    {UI_COPY.contact.contactLabel[lang]}
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={
                      errors.contact ? "err-contact" : undefined
                    }
                    value={formState.contact}
                    onChange={(e) => {
                      setFormState((s) => ({ ...s, contact: e.target.value }));
                      if (errors.contact)
                        setErrors((er) => ({ ...er, contact: undefined }));
                    }}
                    placeholder={UI_COPY.contact.contactPlaceholder[lang]}
                    className="min-h-[48px] w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-base text-[#111827] placeholder-[#6B7280] transition-colors focus:border-[#FF5A36] focus:outline-none"
                  />
                  {errors.contact && (
                    <p
                      id="err-contact"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C83A1A]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.contact}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-details"
                  className="mb-2 block text-xs font-semibold text-[#4B5563]"
                >
                  {UI_COPY.contact.detailsLabel[lang]}
                </label>
                <textarea
                  id="inquiry-details"
                  rows={4}
                  required
                  maxLength={1200}
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={errors.details ? "err-details" : undefined}
                  value={formState.details}
                  onChange={(e) => {
                    setFormState((s) => ({ ...s, details: e.target.value }));
                    if (errors.details)
                      setErrors((er) => ({ ...er, details: undefined }));
                  }}
                  placeholder={UI_COPY.contact.detailsPlaceholder[lang]}
                  className="w-full resize-none rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-base text-[#111827] placeholder-[#6B7280] transition-colors focus:border-[#FF5A36] focus:outline-none"
                />
                {errors.details && (
                  <p
                    id="err-details"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C83A1A]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.details}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF5A36] px-6 py-3 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] shadow-sm transition-colors hover:bg-[#FF7152] hover:shadow-md sm:flex-none"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{UI_COPY.contact.sendWhatsappBtn[lang]}</span>
                </motion.button>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleEmailFallback}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-3 font-[family-name:var(--font-display)] text-sm font-semibold text-[#111827] transition-colors hover:border-slate-300 sm:flex-none"
                >
                  <Send className="h-4 w-4 text-[#C83A1A]" />
                  <span>{UI_COPY.contact.sendEmailBtn[lang]}</span>
                </motion.button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#E5E7EB] pt-8 text-sm text-[#4B5563] sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              {UI_COPY.nav.logo[lang]}
              <span className="text-[#FF5A36]">.</span>
            </span>
            <span className="text-slate-300">•</span>
            <span>{UI_COPY.contact.rights[lang]}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#4B5563]">
            <a
              href="#reels"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#111827]"
            >
              {UI_COPY.nav.reels[lang]}
            </a>
            <a
              href="#editing"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#111827]"
            >
              {UI_COPY.nav.editing[lang]}
            </a>
            <a
              href="#photography"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#111827]"
            >
              {UI_COPY.nav.photography[lang]}
            </a>
            <a
              href="#skills"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#111827]"
            >
              {UI_COPY.nav.skills[lang]}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
