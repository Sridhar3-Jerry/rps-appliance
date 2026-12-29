import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  as: HeadingTag = "h2",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        isCentered ? "mx-auto max-w-2xl items-center text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--brand-primary)]/15 bg-[var(--brand-primary-soft)] px-3.5 py-1 text-xs font-semibold tracking-wide text-[var(--brand-primary)]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]"
          />
          {eyebrow}
        </span>
      )}
      <HeadingTag
        className={cn(
          "font-extrabold text-[var(--text-primary)] text-balance",
          HeadingTag === "h1" ? "fluid-hero" : "fluid-h2"
        )}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p className="fluid-lead text-[var(--text-secondary)] text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  );
}
