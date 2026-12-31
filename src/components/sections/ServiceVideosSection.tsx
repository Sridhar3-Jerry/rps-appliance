"use client";

import { motion } from "framer-motion";
import { Film, Smartphone } from "lucide-react";
import { useMemo, useState } from "react";
import {
  SERVICE_VIDEOS,
  getFeaturedVideos,
  type ServiceVideoItem,
} from "@/config/videos";
import { useLanguage } from "@/providers/LanguageProvider";
import type { ServiceVideoCategory } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoCard } from "@/components/ui/VideoCard";
import { VideoLightboxModal } from "@/components/ui/VideoLightboxModal";

type FilterValue = "all" | ServiceVideoCategory;

const FILTER_OPTIONS: FilterValue[] = [
  "all",
  "ac-wash",
  "ac-gas",
  "washing-machine",
];

interface ServiceVideosSectionProps {
  variant?: "full" | "compact";
  surface?: "page" | "subtle";
  className?: string;
}

export function ServiceVideosSection({
  variant = "full",
  surface = "page",
  className = "",
}: ServiceVideosSectionProps) {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [activeVideo, setActiveVideo] = useState<ServiceVideoItem | null>(null);

  const visibleVideos = useMemo(() => {
    if (variant === "compact") {
      return getFeaturedVideos();
    }
    if (activeFilter === "all") {
      return SERVICE_VIDEOS;
    }
    return SERVICE_VIDEOS.filter((video) => video.category === activeFilter);
  }, [activeFilter, variant]);

  const landscapeVideos = useMemo(
    () => visibleVideos.filter((v) => v.orientation === "landscape"),
    [visibleVideos]
  );
  const portraitVideos = useMemo(
    () => visibleVideos.filter((v) => v.orientation === "portrait"),
    [visibleVideos]
  );

  const isCompact = variant === "compact";

  return (
    <section
      id="service-videos"
      className={`section-py scroll-mt-20 ${
        surface === "subtle"
          ? "border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
          : "bg-[var(--bg-page)]"
      } ${className}`}
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={isCompact ? t.videos.aboutEyebrow : t.videos.eyebrow}
            title={isCompact ? t.videos.aboutTitle : t.videos.title}
            subtitle={isCompact ? t.videos.aboutSubtitle : t.videos.subtitle}
          />

          {!isCompact && (
            <div
              role="tablist"
              aria-label={t.videos.title}
              className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            >
              {FILTER_OPTIONS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative min-h-10 shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                      isActive
                        ? "text-white"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--brand-primary)]/40 hover:text-[var(--brand-primary)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="service-videos-active-tab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[var(--brand-primary)] shadow-[0_8px_18px_-8px_rgba(13,82,199,0.55)]"
                      />
                    )}
                    <span className="relative z-10">
                      {t.videos.categories[filter]}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Compact highlight strip (e.g., About page) */}
        {isCompact ? (
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            {landscapeVideos[0] && (
              <div className="lg:col-span-5">
                <VideoCard
                  video={landscapeVideos[0]}
                  onSelect={setActiveVideo}
                  featured
                />
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
              {portraitVideos.slice(0, 3).map((video, idx) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onSelect={setActiveVideo}
                  delay={0.06 + idx * 0.06}
                  showDescription={false}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-10 flex flex-col gap-10">
            {/* Landscape 16:9 showcase */}
            {landscapeVideos.length > 0 && (
              <div>
                {activeFilter === "all" && (
                  <div className="mb-4 flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
                    <Film
                      className="h-4 w-4 text-[var(--brand-primary)]"
                      aria-hidden="true"
                    />
                    <span>{t.videos.landscapeHeading}</span>
                  </div>
                )}

                <div className="flex flex-col gap-5">
                  {landscapeVideos.length >= 2 ? (
                    <>
                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {landscapeVideos.slice(0, 2).map((video, idx) => (
                          <VideoCard
                            key={video.id}
                            video={video}
                            onSelect={setActiveVideo}
                            featured={idx === 0}
                            delay={idx * 0.06}
                          />
                        ))}
                      </div>
                      {landscapeVideos.length > 2 && (
                        <div
                          className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                            landscapeVideos.length === 4
                              ? "lg:grid-cols-2"
                              : "lg:grid-cols-3"
                          }`}
                        >
                          {landscapeVideos.slice(2).map((video, idx) => (
                            <VideoCard
                              key={video.id}
                              video={video}
                              onSelect={setActiveVideo}
                              delay={0.1 + idx * 0.06}
                            />
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="mx-auto w-full max-w-3xl">
                      {landscapeVideos[0] && (
                        <VideoCard
                          video={landscapeVideos[0]}
                          onSelect={setActiveVideo}
                          featured
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Portrait 9:16 Reels showcase */}
            {portraitVideos.length > 0 && (
              <div>
                {activeFilter === "all" && (
                  <div className="mb-4 flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
                    <Smartphone
                      className="h-4 w-4 text-[var(--brand-primary)]"
                      aria-hidden="true"
                    />
                    <span>{t.videos.portraitHeading}</span>
                  </div>
                )}

                <div
                  className={`grid gap-4 sm:gap-5 ${
                    portraitVideos.length === 1
                      ? "max-w-xs grid-cols-1 sm:max-w-sm"
                      : portraitVideos.length === 2
                        ? "max-w-2xl grid-cols-2"
                        : portraitVideos.length === 3
                          ? "grid-cols-2 sm:grid-cols-3"
                          : "grid-cols-2 lg:grid-cols-4"
                  }`}
                >
                  {portraitVideos.map((video, idx) => (
                    <VideoCard
                      key={video.id}
                      video={video}
                      onSelect={setActiveVideo}
                      delay={idx * 0.06}
                      showDescription={portraitVideos.length <= 2}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Container>

      <VideoLightboxModal
        videos={visibleVideos}
        activeVideo={activeVideo}
        onClose={() => setActiveVideo(null)}
        onSelect={setActiveVideo}
      />
    </section>
  );
}
