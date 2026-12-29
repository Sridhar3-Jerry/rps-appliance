import { Snowflake } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-white shadow-xs",
        className
      )}
    >
      <Snowflake className="h-5 w-5" strokeWidth={2.2} />
    </span>
  );
}
