"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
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
  const [frameReady, setFrameReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const copy = t.videos.items[video.id];
  const isPortrait = video.orientation === "portrait";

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
        className="flex h-full w-full flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)]"
      >
        <div
          className={`relative w-full overflow-hidden bg-[#07101f] ${
            isPortrait ? "aspect-[9/16]" : "aspect-video"
          }`}
        >
          {/* Crisp fallback image visible immediately while video metadata loads */}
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
            className={`object-cover object-center transition-all duration-500 ease-out group-hover:scale-[1.04] ${
              frameReady ? "opacity-0" : "opacity-85"
            }`}
          />

          {/* Authentic video preview frame loaded lazily via metadata + timestamp */}
          {!videoFailed && (
            <video
              src={`${video.src}#t=${video.previewTime}`}
              preload="metadata"
              muted
              playsInline
              tabIndex={-1}
              aria-hidden="true"
              onLoadedData={() => setFrameReady(true)}
              onError={() => setVideoFailed(true)}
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
            className={`glass-surface absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full font-bold whitespace-nowrap text-[var(--text-primary)] shadow-sm ${
              compact ? "px-2 py-0.5 text-[0.65rem]" : "px-2.5 py-1 text-[0.7rem]"
            }`}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]"
            />
            {copy.tag}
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
