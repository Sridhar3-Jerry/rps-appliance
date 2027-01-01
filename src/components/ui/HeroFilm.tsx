"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

export function HeroFilm() {
  const { locale } = useLanguage();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let resume = !reducedMotion.matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        if (!video.paused) {
          resume = true;
          video.pause();
        }
      } else if (resume) {
        resume = false;
        // Native controls remain available when autoplay is blocked.
        video.play().catch(() => {});
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="glow-border-shell glow-border-shell-active [--card-radius:1.75rem]">
      <video
        ref={ref}
        className="relative block aspect-square w-full rounded-[calc(1.75rem-1px)] bg-[#07101f] object-contain shadow-[var(--shadow-elevated)]"
        src="/videos/rps-hero.mp4"
        poster="/images/rps-hero.jpg"
        aria-label={locale === "ta" ? "AC Service Salem வீட்டு உபயோகப் பொருள் சேவைகள்" : "AC Service Salem service film"}
        width={720}
        height={720}
        preload="none"
        playsInline
        muted
        loop
        controls
      />
    </div>
  );
}
