"use client";

import { PlayCircle } from "lucide-react";
import { useState } from "react";
import {
  getVideosByAppliance,
  type ServiceVideoItem,
} from "@/config/videos";
import { useLanguage } from "@/providers/LanguageProvider";
import type { ApplianceKey } from "@/types";
import { SpotlightCard } from "@/components/ui/AnimatedCard";
import { VideoCard } from "@/components/ui/VideoCard";
import { VideoLightboxModal } from "@/components/ui/VideoLightboxModal";

interface ApplianceVideoStripProps {
  appliance: ApplianceKey;
}

export function ApplianceVideoStrip({ appliance }: ApplianceVideoStripProps) {
  const { t } = useLanguage();
  const [activeVideo, setActiveVideo] = useState<ServiceVideoItem | null>(null);
  const videos = getVideosByAppliance(appliance);

  if (videos.length === 0) return null;

  const landscape = videos.filter((v) => v.orientation === "landscape").slice(0, 2);
  const portrait = videos.filter((v) => v.orientation === "portrait").slice(0, 2);

  return (
    <>
      <SpotlightCard
        radius="1.5rem"
        hoverLift={false}
        innerClassName="p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                {t.videos.serviceSectionTitle}
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                {t.videos.serviceSectionSubtitle}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[var(--brand-primary-soft)] px-2.5 py-0.5 text-[0.65rem] font-bold whitespace-nowrap text-[var(--brand-primary)]">
            {t.videos.realWorkBadge}
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {landscape.length > 0 && (
            <div
              className={`grid gap-3 ${
                landscape.length === 1
                  ? "grid-cols-1"
                  : "grid-cols-1 min-[400px]:grid-cols-2"
              }`}
            >
              {landscape.map((video, idx) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onSelect={setActiveVideo}
                  delay={idx * 0.05}
                  compact
                  showDescription={false}
                />
              ))}
            </div>
          )}

          {portrait.length > 0 && (
            <div
              className={`grid gap-3 ${
                portrait.length === 1
                  ? "mx-auto w-full max-w-[240px] grid-cols-1"
                  : "grid-cols-2"
              }`}
            >
              {portrait.map((video, idx) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onSelect={setActiveVideo}
                  delay={idx * 0.05}
                  compact
                  showDescription={false}
                />
              ))}
            </div>
          )}
        </div>
      </SpotlightCard>

      <VideoLightboxModal
        videos={videos}
        activeVideo={activeVideo}
        onClose={() => setActiveVideo(null)}
        onSelect={setActiveVideo}
      />
    </>
  );
}
