"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ServiceVideoItem } from "@/config/videos";
import { useLanguage } from "@/providers/LanguageProvider";
import { AnimatedCard } from "@/components/ui/AnimatedCard";

interface VideoCardProps {
  video: ServiceVideoItem;
  onSelect: (video: ServiceVideoItem) => void;
  delay?: number;
  featured?: boolean;
  compact?: boolean;
  showDescription?: boolean;
}

export function VideoCard({
  video,
  onSelect,
  delay = 0,
  featured = false,
  compact = false,
  showDescription = true,
}: VideoCardProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const soughtRef = useRef(false);
  const [inView, setInView] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const copy = t.videos.items[video.id];
  const isPortrait = video.orientation === "portrait";

  // Start loading the preview frame as soon as the card approaches the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Deterministic seek to previewTime so every card displays its own unique real frame
  useEffect(() => {
    if (!inView || videoFailed) return;
    const el = videoRef.current;
    if (!el) return;

    soughtRef.current = false;

    const targetTime = () => {
      const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : null;
      if (dur === null) return video.previewTime;
      return Math.min(video.previewTime, Math.max(0.1, dur - 0.15));
    };

    const seekPreview = () => {
      if (soughtRef.current) return;
      soughtRef.current = true;
      const next = targetTime();
      if (Math.abs(el.currentTime - next) < 0.08 && el.readyState >= 2) {
        setFrameReady(true);
        return;
      }
      try {
        el.currentTime = next;
      } catch {
        if (el.readyState >= 2) setFrameReady(true);
      }
    };

    const handleSeeked = () => {
      setFrameReady(true);
    };

    const handleLoadedData = () => {
      if (!soughtRef.current && el.readyState >= 1) {
        seekPreview();
      } else if (el.readyState >= 2) {
        setFrameReady(true);
      }
    };

    const handleCanPlay = () => {
      if (soughtRef.current && el.readyState >= 2) {
        setFrameReady(true);
      }
    };

    const handleError = () => {
      setVideoFailed(true);
    };

    el.addEventListener("loadedmetadata", seekPreview);
    el.addEventListener("loadeddata", handleLoadedData);
    el.addEventListener("canplay", handleCanPlay);
    el.addEventListener("seeked", handleSeeked);
    el.addEventListener("error", handleError);

    if (el.readyState >= 1) {
      seekPreview();
    }

    return () => {
      el.removeEventListener("loadedmetadata", seekPreview);
      el.removeEventListener("loadeddata", handleLoadedData);
      el.removeEventListener("canplay", handleCanPlay);
      el.removeEventListener("seeked", handleSeeked);
      el.removeEventListener("error", handleError);
    };
  }, [inView, video.previewTime, video.src, videoFailed]);

  return (
    <AnimatedCard
      delay={delay}
      radius={compact ? "1.125rem" : "1.5rem"}
      active={featured}
      className="h-full"
      innerClassName="group flex h-full flex-col"
    >
      <button
        type="button"
        onClick={() => onSelect(video)}
        aria-label={`${t.videos.playAria}: ${copy.title}`}
        className="flex h-full w-full min-w-0 cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)]"
      >
        <div
          ref={containerRef}
          className={`relative w-full overflow-hidden bg-gradient-to-br from-[#0b1b36] via-[#07101f] to-[#0f294d] ${
            isPortrait ? "aspect-[9/16]" : "aspect-video"
          }`}
        >
          {/* Subtle shimmer while each video's unique frame decodes */}
          {!frameReady && !videoFailed && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-pulse bg-[radial-gradient(ellipse_at_50%_40%,rgba(56,189,248,0.14),transparent_70%)]"
            />
          )}

          {/* Fallback photo only if the video fails to decode */}
          {videoFailed && (
            <Image
              src={video.posterFallback}
              alt={copy.title}
              fill
              sizes={
                isPortrait
                  ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  : featured
                    ? "(max-width: 1024px) 100vw, 55vw"
                    : "(max-width: 768px) 100vw, 33vw"
              }
              className="object-cover object-center opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          )}

          {/* Real unique video frame loaded lazily and sought deterministically */}
          {inView && !videoFailed && (
            <video
              ref={videoRef}
              src={video.src}
              preload="metadata"
              muted
              playsInline
              tabIndex={-1}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.04] ${
                frameReady ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Subtle vignette for readable overlays */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07101f]/75 via-[#07101f]/15 to-[#07101f]/20 transition-opacity duration-300 group-hover:from-[#07101f]/80"
          />

          {/* Top-left tag badge */}
          <span
            className={`glass-surface absolute top-2.5 left-2.5 inline-flex max-w-[calc(100%-1.25rem)] items-center gap-1 rounded-full font-bold whitespace-nowrap text-[var(--text-primary)] shadow-sm ${
              compact ? "px-2 py-0.5 text-[0.65rem]" : "px-2.5 py-1 text-[0.7rem]"
            }`}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-primary)]"
            />
            <span className="truncate">{copy.tag}</span>
          </span>

          {/* Bottom-right duration badge */}
          <span
            className={`absolute right-2.5 bottom-2.5 rounded-md bg-black/70 font-semibold tabular-nums text-white backdrop-blur-xs ${
              compact ? "px-1.5 py-0.5 text-[0.65rem]" : "px-2 py-0.5 text-xs"
            }`}
          >
            {video.duration}
          </span>

          {/* Center play button */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span
              className={`flex items-center justify-center rounded-full border border-white/40 bg-white/92 text-[var(--brand-primary)] shadow-[0_12px_28px_-8px_rgba(7,16,31,0.55)] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-primary)] group-hover:text-white ${
                compact
                  ? "h-10 w-10"
                  : featured
                    ? "h-16 w-16"
                    : "h-12 w-12 sm:h-14 sm:w-14"
              }`}
            >
              <Play
                className={`fill-current translate-x-[1px] ${
                  compact ? "h-4 w-4" : featured ? "h-7 w-7" : "h-5 w-5"
                }`}
              />
            </span>
          </span>
        </div>

        {/* Copy footer */}
        <div
          className={`flex flex-1 flex-col ${
            compact ? "p-3" : "p-4 sm:p-5"
          }`}
        >
          <h3
            className={`font-extrabold text-[var(--text-primary)] transition-colors group-hover:text-[var(--brand-primary)] ${
              compact
                ? "text-xs leading-snug line-clamp-2"
                : "text-sm leading-snug sm:text-[0.98rem]"
            }`}
          >
            {copy.title}
          </h3>
          {showDescription && !compact && (
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2 sm:text-[0.84rem]">
              {copy.description}
            </p>
          )}
        </div>
      </button>
    </AnimatedCard>
  );
}
