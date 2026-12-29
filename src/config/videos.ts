import type {
  ApplianceKey,
  ServiceTypeKey,
  ServiceVideoCategory,
  ServiceVideoId,
  ServiceVideoOrientation,
} from "@/types";

export interface ServiceVideoItem {
  id: ServiceVideoId;
  src: string;
  posterFallback: string;
  previewTime: number;
  duration: string;
  orientation: ServiceVideoOrientation;
  category: ServiceVideoCategory;
  appliance: ApplianceKey;
  serviceType: ServiceTypeKey;
  featured?: boolean;
}

export const SERVICE_VIDEOS: ServiceVideoItem[] = [
  {
    id: "ac-jet-wash-indoor",
    src: "/videos/ac-jet-wash-indoor.mp4",
    posterFallback: "/images/service-ac.jpg",
    previewTime: 1.2,
    duration: "0:54",
    orientation: "landscape",
    category: "ac-wash",
    appliance: "ac",
    serviceType: "general-service",
    featured: true,
  },
  {
    id: "ac-before-cleaning",
    src: "/videos/ac-before-cleaning.mp4",
    posterFallback: "/images/service-ac.jpg",
    previewTime: 1.5,
    duration: "0:10",
    orientation: "landscape",
    category: "ac-wash",
    appliance: "ac",
    serviceType: "general-service",
  },
  {
    id: "ac-after-cleaning",
    src: "/videos/ac-after-cleaning.mp4",
    posterFallback: "/images/service-ac.jpg",
    previewTime: 2.0,
    duration: "1:05",
    orientation: "landscape",
    category: "ac-wash",
    appliance: "ac",
    serviceType: "general-service",
  },
  {
    id: "ac-indoor-opening",
    src: "/videos/ac-indoor-opening.mp4",
    posterFallback: "/images/service-ac.jpg",
    previewTime: 4.0,
    duration: "0:21",
    orientation: "landscape",
    category: "ac-wash",
    appliance: "ac",
    serviceType: "repair",
  },
  {
    id: "ac-reassembly",
    src: "/videos/ac-reassembly.mp4",
    posterFallback: "/images/service-ac.jpg",
    previewTime: 2.5,
    duration: "0:17",
    orientation: "landscape",
    category: "ac-wash",
    appliance: "ac",
    serviceType: "installation",
  },
  {
    id: "ac-outdoor-jet-wash",
    src: "/videos/ac-outdoor-jet-wash.mp4",
    posterFallback: "/images/ac-installation.jpg",
    previewTime: 1.2,
    duration: "0:10",
    orientation: "portrait",
    category: "ac-gas",
    appliance: "ac",
    serviceType: "general-service",
    featured: true,
  },
  {
    id: "ac-gas-refill-gauge",
    src: "/videos/ac-gas-refill-gauge.mp4",
    posterFallback: "/images/ac-installation.jpg",
    previewTime: 3.0,
    duration: "0:34",
    orientation: "portrait",
    category: "ac-gas",
    appliance: "ac",
    serviceType: "gas-refill",
    featured: true,
  },
  {
    id: "ac-gas-pressure-check",
    src: "/videos/ac-gas-pressure-check.mp4",
    posterFallback: "/images/ac-installation.jpg",
    previewTime: 1.5,
    duration: "0:17",
    orientation: "portrait",
    category: "ac-gas",
    appliance: "ac",
    serviceType: "gas-refill",
  },
  {
    id: "washing-machine-drum-clean",
    src: "/videos/washing-machine-drum-clean.mp4",
    posterFallback: "/images/service-washing-machine.jpg",
    previewTime: 10.0,
    duration: "1:31",
    orientation: "portrait",
    category: "washing-machine",
    appliance: "washing-machine",
    serviceType: "general-service",
    featured: true,
  },
];

export function getVideosByAppliance(appliance: ApplianceKey): ServiceVideoItem[] {
  return SERVICE_VIDEOS.filter((video) => video.appliance === appliance);
}

export function getFeaturedVideos(): ServiceVideoItem[] {
  return SERVICE_VIDEOS.filter((video) => video.featured);
}
