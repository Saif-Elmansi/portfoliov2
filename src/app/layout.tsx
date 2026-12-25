import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import "./globals.css";
import { ArchitecturalBackground } from "@/components/ArchitecturalBackground";
import { Navbar } from "@/components/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";

const ContactFooter = dynamic(
  () =>
    import("@/components/ContactFooter").then((mod) => mod.ContactFooter),
  {
    loading: () => (
      <div
        aria-hidden="true"
        className="mt-16 h-[480px] w-full animate-pulse border-t border-[#E5E7EB] bg-white"
      />
    ),
  }
);

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://saifmohamed.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F9FA",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Saif Mohamed (سيف محمد) — Photographer, Video Creator & Photo Editor",
    template: "%s | Saif Mohamed",
  },
  description:
    "Bilingual portfolio of Saif Mohamed (سيف محمد) — Commercial Photographer, Vertical Reels & AI Video Creator, and Photo Editor based in Giza, Egypt.",
  keywords: [
    "Saif Mohamed",
    "سيف محمد",
    "Photographer Giza Cairo",
    "مصور منتجات وكافيهات",
    "Commercial Product Photography Egypt",
    "Food and Cafe Photographer Cairo",
    "Reels Creator Egypt",
    "AI Video Creator",
    "Photo Retouching Color Grading",
  ],
  authors: [{ name: "Saif Mohamed" }],
  creator: "Saif Mohamed",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Saif Mohamed Portfolio",
    title: "Saif Mohamed (سيف محمد) — Photographer, Video Creator & Photo Editor",
    description:
      "Product, cafe, and event photography, vertical commercial reels, and manual photo retouching in Giza & Cairo, Egypt.",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    images: [
      {
        url: "/images/saif.jpg",
        width: 1365,
        height: 2048,
        alt: "Saif Mohamed — Photographer, Video Creator & Photo Editor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saif Mohamed — Photographer, Video Creator & Photo Editor",
    description:
      "Commercial photography, vertical reels, and manual photo retouching in Giza, Egypt.",
    images: ["/images/saif.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative min-h-screen bg-[#F8F9FA] text-[#111827] antialiased selection:bg-[#FF5A36] selection:text-white">
        <LanguageProvider>
          <ArchitecturalBackground />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1 focus:outline-none">
              {children}
            </main>
            <ContactFooter />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
