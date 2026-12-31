"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Fan,
  Gauge,
  Maximize2,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  ThermometerSnowflake,
  Waves,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  HERO_REEL_SCENES,
  HERO_REEL_UI_COPY,
  type HeroReelScene,
} from "@/config/hero-reel";
import { SERVICE_VIDEOS, type ServiceVideoItem } from "@/config/videos";
import { trackEvent } from "@/lib/analytics";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/LanguageProvider";
import { VideoLightboxModal } from "@/components/ui/VideoLightboxModal";

const SCENE_ICON_MAP: Record<HeroReelScene["icon"], typeof Fan> = {
  sparkles: Sparkles,
  fan: Fan,
  gas: Gauge,
  fridge: ThermometerSnowflake,
  washer: Waves,
  shield: ShieldCheck,
};

/**
 * Interactive Homepage Hero explainer video reel.
 * Combines real field .mp4 clips (with blurred studio framing for portrait
 * videos) and animated Ken Burns photo slides (including Refrigerator care),
 * with bilingual EN/TA captions, segmented progress bar, and full-clip modal.
 */
export function HeroVideoReel() {
  const { locale } = useLanguage();
  const ui = HERO_REEL_UI_COPY[locale];

  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [lightboxVideo, setLightboxVideo] = useState<ServiceVideoItem | null>(
    null
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const elapsedRef = useRef(0);

  const totalScenes = HERO_REEL_SCENES.length;
  const currentScene = HERO_REEL_SCENES[sceneIndex];
  const nextScene = HERO_REEL_SCENES[(sceneIndex + 1) % totalScenes];
  const SceneIcon = SCENE_ICON_MAP[currentScene.icon];

  const activeFullVideo = useMemo(
    () =>
      currentScene.videoId
        ? SERVICE_VIDEOS.find((v) => v.id === currentScene.videoId) ?? null
        : null,
    [currentScene.videoId]
  );

  const effectivePlaying = isPlaying && !lightboxVideo;

  const goToScene = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % totalScenes) + totalScenes) % totalScenes;
      elapsedRef.current = 0;
      setProgress(0);
      setVideoReady(false);
      setVideoFailed(false);
      setSceneIndex(normalized);
    },
    [totalScenes]
  );

  const goNext = useCallback(() => {
    goToScene(sceneIndex + 1);
  }, [goToScene, sceneIndex]);

  const goPrev = useCallback(() => {
    goToScene(sceneIndex - 1);
  }, [goToScene, sceneIndex]);

  // Progress timer driving automatic scene advancement (muted autoplay loop).
  useEffect(() => {
    if (!effectivePlaying) return;

    let rafId = 0;
    let lastTime = performance.now();
    const duration = currentScene.durationMs;

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 120);
      lastTime = now;
      elapsedRef.current += dt;

      const pct = Math.min(1, elapsedRef.current / duration);
      setProgress(pct);

      if (elapsedRef.current >= duration) {
        elapsedRef.current = 0;
        setProgress(0);
        setVideoReady(false);
        setVideoFailed(false);
        setSceneIndex((prev) => (prev + 1) % totalScenes);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [currentScene.durationMs, effectivePlaying, sceneIndex, totalScenes]);

  // Seek to startTime and sync inline video playback with play/pause state.
  useEffect(() => {
    if (currentScene.kind !== "video") return;
    const el = videoRef.current;
    if (!el) return;

    const seekStart = () => {
      const target = currentScene.startTime ?? 0;
      if (target > 0 && Number.isFinite(el.duration) && el.duration > target) {
        try {
          if (Math.abs(el.currentTime - target) > 0.4) {
            el.currentTime = target;
          }
        } catch {
          // Ignore seek errors on streaming buffers
        }
      }
      if (effectivePlaying) {
        el.play().catch(() => {
          // Autoplay blocked — poster remains cleanly visible
        });
      }
    };

    const handleCanPlay = () => {
      setVideoReady(true);
      if (effectivePlaying) {
        el.play().catch(() => {});
      }
    };

    const handleError = () => {
      setVideoFailed(true);
    };

    el.addEventListener("loadedmetadata", seekStart);
    el.addEventListener("canplay", handleCanPlay);
    el.addEventListener("error", handleError);

    if (el.readyState >= 1) {
      seekStart();
    }
    if (el.readyState >= 2) {
      setVideoReady(true);
    }

    if (!effectivePlaying) {
      el.pause();
    } else if (el.paused && el.readyState >= 2) {
      el.play().catch(() => {});
    }

    return () => {
      el.removeEventListener("loadedmetadata", seekStart);
      el.removeEventListener("canplay", handleCanPlay);
      el.removeEventListener("error", handleError);
    };
  }, [
    currentScene.id,
    currentScene.kind,
    currentScene.startTime,
    effectivePlaying,
  ]);

  // Keep play/pause toggled cleanly without resetting seek.
  useEffect(() => {
    if (currentScene.kind !== "video") return;
    const el = videoRef.current;
    if (!el) return;

    if (effectivePlaying) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [currentScene.kind, effectivePlaying]);

  const openFullClip = () => {
    if (!activeFullVideo) return;
    trackEvent("cta_click", {
      location: "hero_reel_expand",
      video_id: activeFullVideo.id,
    });
    setLightboxVideo(activeFullVideo);
  };

  return (
    <>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={ui.regionLabel}
        className="glow-border-shell glow-border-shell-active [--card-radius:1.75rem]"
      >
        <div className="overflow-hidden rounded-[calc(1.75rem-1px)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)]">
          {/* Video / Ken Burns Canvas */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#07101f]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0.2 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.35, ease: MOTION_EASE }}
                className="relative h-full w-full"
              >
                {/* Instant crisp poster / background frame */}
                <Image
                  src={currentScene.poster}
                  alt={currentScene.title[locale]}
                  fill
                  priority={sceneIndex === 0}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={cn(
                    "object-cover transition-transform duration-700",
                    currentScene.kind === "video" &&
                      currentScene.orientation === "portrait"
                      ? "scale-110 opacity-45 blur-xl"
                      : currentScene.id === "intro" ||
                          currentScene.id === "outro"
                        ? "object-top"
                        : "object-center"
                  )}
                />

                {/* Animated Ken Burns photo slide for non-video scenes (Intro, Fridge, Outro) */}
                {currentScene.kind === "image" && (
                  <motion.div
                    key={`kb-${currentScene.id}`}
                    initial={{ scale: 1 }}
                    animate={
                      effectivePlaying ? { scale: 1.07 } : { scale: 1.02 }
                    }
                    transition={{
                      duration: currentScene.durationMs / 1000,
                      ease: "linear",
                    }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={currentScene.src}
                      alt={currentScene.title[locale]}
                      fill
                      priority={sceneIndex === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={cn(
                        "object-cover",
                        currentScene.id === "intro" ||
                          currentScene.id === "outro"
                          ? "object-top"
                          : "object-center"
                      )}
                    />
                  </motion.div>
                )}

                {/* Real muted inline service video clip */}
                {currentScene.kind === "video" && !videoFailed && (
                  <div className="absolute inset-0 z-[1] flex items-center justify-center">
                    <video
                      ref={videoRef}
                      key={currentScene.src}
                      src={currentScene.src}
                      poster={
                        currentScene.orientation === "landscape"
                          ? currentScene.poster
                          : undefined
                      }
                      preload="auto"
                      muted
                      playsInline
                      loop
                      onLoadedData={() => setVideoReady(true)}
                      tabIndex={-1}
                      aria-hidden="true"
                      className={cn(
                        "transition-opacity duration-300",
                        currentScene.orientation === "portrait"
                          ? "h-full aspect-[9/16] max-w-full rounded-sm bg-[#07101f]/35 object-cover shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
                          : "h-full w-full object-cover",
                        videoReady ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Preload next video metadata silently for seamless transitions */}
            {nextScene.kind === "video" && nextScene.id !== currentScene.id && (
              <video
                src={nextScene.src}
                preload="metadata"
                muted
                playsInline
                aria-hidden="true"
                className="pointer-events-none hidden"
              />
            )}

            {/* Subtle top vignette for progress bars & chapter pill */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#07101f]/75 via-[#07101f]/25 to-transparent"
            />

            {/* Top segmented clickable progress bars */}
            <div
              className="absolute inset-x-3 top-3 z-10 flex items-center gap-1.5 sm:inset-x-4"
              role="tablist"
              aria-label={ui.regionLabel}
            >
              {HERO_REEL_SCENES.map((scene, idx) => {
                const isDone = idx < sceneIndex;
                const isCurrent = idx === sceneIndex;
                const widthPct = isDone
                  ? 100
                  : isCurrent
                    ? Math.round(progress * 100)
                    : 0;

                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={ui.jumpToSceneAria
                      .replace("{index}", String(idx + 1))
                      .replace("{title}", scene.title[locale])}
                    onClick={() => goToScene(idx)}
                    className="group flex h-4 flex-1 cursor-pointer items-center"
                  >
                    <span className="block h-1 w-full overflow-hidden rounded-full bg-white/30 backdrop-blur-xs transition-all group-hover:h-1.5">
                      <span
                        className="block h-full rounded-full bg-white"
                        style={{ width: `${widthPct}%` }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Chapter badge & live reel pill */}
            <div className="pointer-events-none absolute inset-x-3 top-8 z-10 flex items-center justify-between gap-2 sm:inset-x-4">
              <span className="inline-flex max-w-[68%] items-center gap-1.5 rounded-full border border-white/25 bg-[#07101f]/65 px-2.5 py-1 text-[0.68rem] font-bold text-white backdrop-blur-md sm:px-3 sm:text-xs">
                <SceneIcon
                  className="h-3.5 w-3.5 shrink-0 text-sky-300"
                  aria-hidden="true"
                />
                <span className="truncate">{currentScene.tag[locale]}</span>
              </span>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-[#07101f]/60 px-2.5 py-1 text-[0.65rem] font-semibold text-white/95 backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    effectivePlaying
                      ? "animate-pulse bg-emerald-400"
                      : "bg-slate-400"
                  )}
                />
                <span>{ui.liveReelBadge}</span>
              </span>
            </div>

            {/* Clickable Play/Pause hint overlay on subtle bottom-right */}
            {activeFullVideo && (
              <button
                type="button"
                onClick={openFullClip}
                aria-label={ui.expandAria}
                className="absolute right-3 bottom-3 z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-[#07101f]/75 px-3 py-1.5 text-[0.7rem] font-bold text-white shadow-md backdrop-blur-md transition-all hover:scale-105 hover:bg-[var(--brand-primary)] active:scale-95 sm:right-4 sm:bottom-4 sm:text-xs"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.expandLabel}</span>
              </button>
            )}
          </div>

          {/* Clean Caption & Player Controls Bar (never blocks video footage) */}
          <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 shrink-0 rounded-md bg-[var(--brand-primary-soft)] px-1.5 py-0.5 text-[0.65rem] font-bold tabular-nums text-[var(--brand-primary)]">
                  {sceneIndex + 1}/{totalScenes}
                </span>
                <p className="text-sm font-extrabold leading-snug text-[var(--text-primary)]">
                  {currentScene.title[locale]}
                </p>
              </div>
              <p className="mt-1 line-clamp-2 text-xs leading-snug text-[var(--text-secondary)]">
                {currentScene.caption[locale]}
              </p>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
              <span className="text-[0.68rem] font-semibold text-[var(--text-muted)] sm:hidden">
                {effectivePlaying ? ui.playing : ui.paused}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={ui.prevAria}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? ui.pauseAria : ui.playAria}
                  aria-pressed={!isPlaying}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--brand-primary)] text-white shadow-xs transition-all hover:bg-[var(--brand-primary-hover)] active:scale-95"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play
                      className="h-4 w-4 translate-x-[0.5px]"
                      aria-hidden="true"
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={ui.nextAria}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-clip modal player with sound & scrubbing */}
      <VideoLightboxModal
        videos={SERVICE_VIDEOS}
        activeVideo={lightboxVideo}
        onClose={() => setLightboxVideo(null)}
        onSelect={setLightboxVideo}
      />
    </>
  );
}
