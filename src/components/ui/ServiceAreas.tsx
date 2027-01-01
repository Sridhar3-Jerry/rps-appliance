import { serviceAreaGroups } from "@/config/service-areas";

export function ServiceAreas({ locale }: { locale: "en" | "ta" }) {
  return (
    <div className="w-full min-w-0 divide-y divide-[var(--border-subtle)] text-sm">
      {serviceAreaGroups.map(({ title, areas }) => (
        <details key={title.en}>
          <summary className="cursor-pointer py-3 font-semibold text-[var(--brand-primary)] hover:underline">
            {title[locale]} ({areas.length})
          </summary>
          <ul className="flex flex-wrap gap-2 pb-4">
            {areas.map((area) => (
              <li key={area.en} className="max-w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs leading-relaxed font-medium break-words text-[var(--text-primary)]">
                {area[locale]}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
