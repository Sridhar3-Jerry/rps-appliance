import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  variant?: "mark" | "full";
  priority?: boolean;
  className?: string;
  alt?: string;
}

export function BrandMark({
  variant = "mark",
  priority = false,
  className,
  alt = "RPS Appliances",
}: BrandMarkProps) {
  const isFull = variant === "full";
  const src = isFull ? "/images/rps-logo.png" : "/images/rps-logo-mark.png";
  const width = isFull ? 2058 : 1042;
  const height = 604;

  return (
    <span
      className={cn(
        "inline-flex max-w-full shrink-0 items-center justify-center rounded-xl px-2 py-1 transition-colors duration-200 dark:bg-white/95 dark:shadow-sm",
        className ?? (isFull ? "h-12 sm:h-[52px]" : "h-10 sm:h-11")
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="h-full w-auto object-contain select-none"
      />
    </span>
  );
}
