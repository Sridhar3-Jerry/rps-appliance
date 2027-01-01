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
  alt = "AC Service Salem",
}: BrandMarkProps) {
  const isFull = variant === "full";
  const src = isFull ? "/images/ac-service-salem.png" : "/images/ac-service-salem-mark.png";
  const width = isFull ? 1536 : 648;
  const height = isFull ? 1024 : 336;

  const sizes = isFull ? "240px" : "128px";

  return (
    <span
      className={cn(
        "inline-flex max-w-full shrink-0 items-center justify-center px-1 py-0.5",
        className ?? (isFull ? "h-12 sm:h-[52px]" : "h-10 sm:h-11")
      )}
    >
      <span className="relative inline-flex h-full">
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          width={width}
          height={height}
          priority={priority}
          className="h-full w-auto object-contain select-none"
        />
        {/* Lighten only the navy details on dark surfaces. */}
        <Image
          src={src}
          alt=""
          sizes={sizes}
          width={width}
          height={height}
          className={cn(
            "pointer-events-none absolute inset-0 hidden h-full w-full brightness-0 invert dark:block",
            isFull ? "brand-full-contrast" : "brand-mark-contrast"
          )}
        />
      </span>
    </span>
  );
}
