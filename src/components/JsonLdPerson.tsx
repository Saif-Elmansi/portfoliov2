import React from "react";
import { PROFILE } from "@/data/portfolioData";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://saifmohamed.com";

export function JsonLdPerson() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Saif Mohamed",
    alternateName: "سيف محمد",
    url: SITE_URL,
    image: `${SITE_URL}/images/saif.jpg`,
    jobTitle: "Photographer, Video Creator & Photo Editor",
    description:
      "Commercial photographer, vertical reels & AI video creator, and photo retoucher based in Giza, Egypt.",
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Giza",
      addressCountry: "EG",
    },
    knowsLanguage: ["en", "ar"],
    knowsAbout: [
      "Commercial Product Photography",
      "Food & Cafe Photography",
      "Event Photography",
      "Short-Form Reels Production",
      "AI Video & Audio Production",
      "Prompt Engineering",
      "Photo Retouching & Color Grading",
      "Adobe Photoshop",
      "Adobe Premiere Pro",
      "Camera Raw",
      "Adobe Illustrator",
      "Adobe InDesign",
      "DaVinci Resolve",
    ],
  };

  // Escape "<" per OWASP JSON-in-script recommendation; rendered via React 19 native script text child (zero dangerouslySetInnerHTML)
  const safeJson = JSON.stringify(schema).replace(/</g, "\\u003c");

  return <script type="application/ld+json">{safeJson}</script>;
}
