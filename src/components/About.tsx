"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { about } from "@/content/content";

export default function About() {
  const { t } = useLanguage();

  return (
    <p className="max-w-3xl text-lg leading-relaxed text-muted">{t(about)}</p>
  );
}
