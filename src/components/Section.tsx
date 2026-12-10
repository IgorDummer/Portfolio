"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { sectionTitles } from "@/content/content";
import Typewriter from "./Typewriter";
import { useInView } from "./useInView";
import type { ReactNode } from "react";

// Signature element: every section is marked with a monospace code-comment
// eyebrow carrying its index — encoding the real reading order of the CV.
export default function Section({
  id,
  index,
  children,
}: {
  id: string;
  index: number;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  const [headerRef, inView] = useInView<HTMLElement>();
  const num = String(index).padStart(2, "0");

  return (
    <section id={id} className="scroll-mt-20 border-t border-border/60">
      <div className="mx-auto max-w-5xl px-6 py-9 sm:py-11">
        <header ref={headerRef} className="mb-6">
          <p className="eyebrow mb-3">
            <span className="accent">//</span>{" "}
            <Typewriter phrases={[`${num} · ${id}`]} active={inView} speed={45} />
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {t(sectionTitles[id])}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}
