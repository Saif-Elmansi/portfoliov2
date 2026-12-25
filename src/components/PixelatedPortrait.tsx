"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

interface PixelatedPortraitProps {
  alt: string;
  primarySrc?: string;
  fallbackSrc?: string;
  sizes?: string;
  className?: string;
}

// Stepped pixel grid widths (nearest-neighbor mosaic -> crystal-clear full resolution)
const PIXEL_STEPS = [16, 26, 42, 68, 112, 184];
const TOTAL_DURATION_MS = 1200;

export function PixelatedPortrait({
  alt,
  primarySrc = "/images/saif.jpg",
  fallbackSrc = "/images/saif.png",
  sizes = "(max-width: 1024px) 90vw, 38vw",
  className = "object-cover object-[50%_26%]",
}: PixelatedPortraitProps) {
  const [src, setSrc] = useState(primarySrc);
  const [loaded, setLoaded] = useState(false);
  const [done, setDone] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgElRef = useRef<HTMLImageElement | null>(null);

  // Draw a crisp nearest-neighbor pixelated frame simulating object-cover (50% 26%)
  const drawPixelStep = useCallback(
    (img: HTMLImageElement, sampleWidth: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const cw = canvas.clientWidth || 400;
      const ch = canvas.clientHeight || 500;
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const iw = img.naturalWidth || cw;
      const ih = img.naturalHeight || ch;

      // Calculate object-cover crop rectangle with 50% horizontal, 26% vertical focus
      const containerRatio = cw / ch;
      const imageRatio = iw / ih;
      let sx = 0;
      let sy = 0;
      let sw = iw;
      let sh = ih;

      if (imageRatio > containerRatio) {
        sw = ih * containerRatio;
        sx = (iw - sw) * 0.5;
      } else {
        sh = iw / containerRatio;
        sy = (ih - sh) * 0.26;
      }

      const sampleHeight = Math.max(
        8,
        Math.round(sampleWidth * (ch / cw))
      );

      const offscreen = document.createElement("canvas");
      offscreen.width = sampleWidth;
      offscreen.height = sampleHeight;
      const octx = offscreen.getContext("2d");
      if (!octx) return;

      octx.imageSmoothingEnabled = true;
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, sampleWidth, sampleHeight);

      ctx.clearRect(0, 0, cw, ch);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(offscreen, 0, 0, sampleWidth, sampleHeight, 0, 0, cw, ch);
    },
    []
  );

  useEffect(() => {
    if (!loaded || !imgElRef.current) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDone(true);
      return;
    }

    const img = imgElRef.current;
    const start = performance.now();
    let rafId = 0;
    let lastStepIdx = -1;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / TOTAL_DURATION_MS);

      // First 82% steps through crisp pixel resolutions; final 18% fades into full-res image
      const stepPhase = Math.min(0.999, progress / 0.82);
      const stepIdx = Math.min(
        PIXEL_STEPS.length - 1,
        Math.floor(stepPhase * PIXEL_STEPS.length)
      );

      if (stepIdx !== lastStepIdx) {
        lastStepIdx = stepIdx;
        drawPixelStep(img, PIXEL_STEPS[stepIdx]);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        if (progress > 0.8) {
          const fade = 1 - (progress - 0.8) / 0.2;
          canvas.style.opacity = String(Math.max(0, fade));
        } else {
          canvas.style.opacity = "1";
        }
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDone(true);
      }
    };

    // Render initial blocky mosaic immediately before first rAF
    drawPixelStep(img, PIXEL_STEPS[0]);
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [loaded, drawPixelStep]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F1F5F9]">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes={sizes}
        className={`${className} transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={(e) => {
          imgElRef.current = e.currentTarget;
          setLoaded(true);
        }}
        onError={() => {
          if (src !== fallbackSrc) {
            setSrc(fallbackSrc);
          }
        }}
      />

      {!done && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full [image-rendering:pixelated]"
        />
      )}
    </div>
  );
}
