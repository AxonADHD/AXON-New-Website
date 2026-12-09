"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative hero loop. The poster image underneath is what paints first; the video is only fetched once the page has
 * loaded, so it never competes with first paint. Phones get a smaller encode, and visitors who ask for reduced motion
 * or reduced data keep the still image and download nothing.
 */
export function HeroVideo({ src, mobileSrc, className }: { src: string; mobileSrc: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = () => {
      video.src = window.matchMedia("(max-width: 767px)").matches ? mobileSrc : src;
      // Autoplay can be refused (e.g. low-power mode): the poster simply stays.
      video.play().catch(() => {});
    };
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [src, mobileSrc]);

  // No `poster` attribute: until it plays, the video is transparent and the poster <Image> behind it shows through.
  return <video ref={ref} className={className} muted loop playsInline preload="none" aria-hidden />;
}
