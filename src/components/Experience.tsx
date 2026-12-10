"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { experience, type ExperienceEntry } from "@/content/content";

function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const { t } = useLanguage();

  return (
    <li className="relative pl-8">
      {/* Timeline rail + node */}
      <span className="absolute left-0 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent ring-4 ring-bg" />
      <span className="absolute left-0 top-2 h-full w-px -translate-x-1/2 bg-border" />
      <span className="rail-fill absolute left-0 top-2 h-full w-px bg-accent" />

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-xl font-semibold">
          {t(entry.role)}
        </h3>
        <span className="font-mono text-sm text-accent">{t(entry.period)}</span>
      </div>

      <p className="mt-1 font-mono text-sm text-muted">
        {entry.company} <span className="text-faint">·</span> {t(entry.location)}
      </p>

      <ul className="mt-4 space-y-2">
        {entry.bullets.map((b, i) => (
          <li key={i} className="flex gap-3 text-muted">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />
            <span className="leading-relaxed">{t(b)}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Experience() {
  return (
    <ol className="space-y-8">
      {experience.map((entry, i) => (
        <ExperienceItem key={`${entry.company}-${i}`} entry={entry} />
      ))}
    </ol>
  );
}
