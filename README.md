# Saif Mohamed — Creative Portfolio

Bilingual (Arabic & English) photography, vertical reels, and retouching portfolio for **Saif Mohamed** (Giza, Egypt).

## Features
- **Bilingual EN / AR (`LTR` & `RTL`)**: Instant language toggle in the header with **Space Grotesk + Inter** for English and **Cairo + IBM Plex Sans Arabic** for Arabic.
- **Reels & Short-Form Video**: All 11 vertical (`9:16`) reels with `IntersectionObserver` lazy loading, poster WebP frames, muted hover preview, and sound modal.
- **Manual Retouching & Color Grading**: Interactive Before / After comparison slider highlighting hand-crafted editing in **Adobe Photoshop** and **Camera Raw**.
- **Photography Gallery**: Masonry grid across Products, Cafes & Food, Events, Interiors, and Weddings with incremental pagination and keyboard-navigable lightbox.
- **Production Hardening**: Security & CSP headers, immutable media `Cache-Control` headers, `sitemap.xml`, `robots.txt`, `Person` JSON-LD schema, WCAG AA contrast, `prefers-reduced-motion` support, and bilingual `error` / `404` boundaries.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Adding Vercel Analytics & Speed Insights (Optional)

Once deployed on Vercel, enable Analytics and Speed Insights in two quick steps:

1. Install the packages:
   ```bash
   npm install @vercel/analytics @vercel/speed-insights
   ```
2. Import and render `<Analytics />` and `<SpeedInsights />` inside `src/app/layout.tsx` right before `</body>`:
   ```tsx
   import { Analytics } from "@vercel/analytics/next";
   import { SpeedInsights } from "@vercel/speed-insights/next";
   ```
   *(Note: `https://va.vercel-scripts.com` and `https://vitals.vercel-insights.com` are already whitelisted in `next.config.ts` CSP.)*
