"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  X,
} from "lucide-react";
import { useEffect } from "react";
import type { ServiceVideoItem } from "@/config/videos";
import { trackEvent, trackWhatsAppClick } from "@/lib/analytics";
import { MOTION_EASE } from "@/lib/motion";
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/providers/LanguageProvider";
import { ButtonLink, ShineButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface VideoLightboxModalProps {
  videos: ServiceVideoItem[];
  activeVideo: ServiceVideoItem | null;
  onClose: () => void;
  onSelect: (video: ServiceVideoItem) => void;
}

export function VideoLightboxModal({
  videos,
  activeVideo,
  onClose,
  onSelect,
}: VideoLightboxModalProps) {
  const { locale, t } = useLanguage();

  const currentIndex = activeVideo
    ? videos.findIndex((item) => item.id === activeVideo.id)
    : -1;
  const hasMultiple = videos.length > 1 && currentIndex !== -1;

  const goPrev = () => {
    if (!hasMultiple) return;
    const prevIndex = (currentIndex - 1 + videos.length) % videos.length;
    onSelect(videos[prevIndex]);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    const nextIndex = (currentIndex + 1) % videos.length;
    onSelect(videos[nextIndex]);
  };

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && videos.length > 1) {
        const idx = videos.findIndex((item) => item.id === activeVideo.id);
        if (idx !== -1) {
          onSelect(videos[(idx - 1 + videos.length) % videos.length]);
        }
      } else if (event.key === "ArrowRight" && videos.length > 1) {
        const idx = videos.findIndex((item) => item.id === activeVideo.id);
        if (idx !== -1) {
          onSelect(videos[(idx + 1) % videos.length]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo, videos, onClose, onSelect]);

  return (
    <AnimatePresence>
      {activeVideo && (() => {
        const copy = t.videos.items[activeVideo.id];
        const isPortrait = activeVideo.orientation === "portrait";
        const waUrl = buildWhatsAppUrl(
          buildServiceWhatsAppMessage(
            t.appliances[activeVideo.appliance],
            copy.title,
            locale
          )
        );

        return (
          <motion.div
            key="video-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={copy.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040a14]/88 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:p-6"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.videos.closeAria}
              className="fixed top-[max(0.875rem,env(safe-area-inset-top))] right-[max(0.875rem,env(safe-area-inset-right))] z-[110] inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#091830] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Modal shell */}
            <motion.div
              key={activeVideo.id}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.26, ease: MOTION_EASE }}
              onClick={(event) => event.stopPropagation()}
              className={`relative max-h-[90dvh] w-full overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-[var(--bg-card)] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.8)] ${
                isPortrait
                  ? "max-w-3xl grid grid-cols-1 md:grid-cols-12"
                  : "max-w-4xl flex flex-col"
              }`}
            >
              {/* Video stage */}
              <div
                className={`relative flex items-center justify-center bg-black ${
                  isPortrait
                    ? "md:col-span-6 lg:col-span-5"
                    : "w-full"
                }`}
              >
                <video
                  key={activeVideo.src}
                  src={activeVideo.src}
                  poster={activeVideo.posterFallback}
                  controls
                  autoPlay
                  playsInline
                  className={`w-full object-contain ${
                    isPortrait
                      ? "max-h-[48dvh] aspect-[9/16] md:max-h-[82dvh]"
                      : "max-h-[52dvh] aspect-video sm:max-h-[62dvh]"
                  }`}
                />
              </div>

              {/* Details & conversion panel */}
              <div
                className={`flex flex-col justify-between gap-5 p-5 sm:p-6 ${
                  isPortrait ? "md:col-span-6 lg:col-span-7 md:p-8" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-primary-soft)] px-3 py-1 text-xs font-bold text-[var(--brand-primary)]">
                      <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {copy.tag}
                    </span>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                      {activeVideo.duration}
                    </span>
                    {hasMultiple && (
                      <span className="ml-auto text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                        {currentIndex + 1} / {videos.length}
                      </span>
                    )}
                  </div>

                  <h3 className="fluid-h3 mt-4 font-extrabold text-[var(--text-primary)]">
                    {copy.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {copy.description}
                  </p>
                </div>

                <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5">
                  <div className="flex flex-col gap-2.5 min-[420px]:flex-row min-[420px]:flex-wrap">
                    <ShineButtonLink
                      href={`/contact?appliance=${activeVideo.appliance}&serviceType=${activeVideo.serviceType}`}
                      variant="primary"
                      size="md"
                      onClick={() => {
                        trackEvent("cta_click", {
                          location: "video_modal",
                          appliance: activeVideo.appliance,
                          service_type: activeVideo.serviceType,
                        });
                        onClose();
                      }}
                      className="w-full min-[420px]:flex-1 sm:flex-none"
                    >
                      <span>{t.videos.bookSimilarCta}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </ShineButtonLink>
                    <ButtonLink
                      href={waUrl}
                      external
                      variant="whatsapp"
                      size="md"
                      onClick={() =>
                        trackWhatsAppClick(
                          "video_modal",
                          activeVideo.appliance,
                          activeVideo.serviceType
                        )
                      }
                      className="w-full min-[420px]:flex-1 sm:flex-none"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>{t.videos.whatsappCta}</span>
                    </ButtonLink>
                  </div>

                  {hasMultiple && (
                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label={t.videos.prevAria}
                        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        <span>{t.videos.prevAria}</span>
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label={t.videos.nextAria}
                        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                      >
                        <span>{t.videos.nextAria}</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      })()}
    </AnimatePresence>
  );
}
