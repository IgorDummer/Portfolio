"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { education } from "@/content/content";

export default function Education() {
  const { t } = useLanguage();

  return (
    <ul className="space-y-6">
      {education.map((entry) => (
        <li
          key={entry.school.en + entry.period}
          className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border/60 pb-6 last:border-0 last:pb-0"
        >
          <div>
            <h3 className="font-display text-lg font-semibold">
              {t(entry.course)}
            </h3>
            <p className="mt-1 font-mono text-sm text-muted">{t(entry.school)}</p>
          </div>
          <span className="font-mono text-sm text-accent">{entry.period}</span>
        </li>
      ))}
    </ul>
  );
}
