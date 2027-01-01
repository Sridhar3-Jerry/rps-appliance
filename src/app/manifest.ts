import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/config/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AC Service Salem | AC, Refrigerator & Washing Machine Service",
    short_name: BUSINESS_CONFIG.name,
    description:
      "24×7 doorstep AC, refrigerator, and washing machine repair, installation, and maintenance service in Salem.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0d52c7",
    lang: "en-IN",
    icons: [
      {
        src: "/icon.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
