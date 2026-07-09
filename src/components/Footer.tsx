"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { profile, ui } from "@/content/content";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-10">
        <p className="font-mono text-sm text-faint">
          © {year} {profile.name}
        </p>
        <p className="font-mono text-sm text-faint">{t(ui.footerNote)}</p>
      </div>
    </footer>
  );
}
