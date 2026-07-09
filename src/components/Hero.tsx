"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import { profile, hero } from "@/content/content";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[70vh] max-w-5xl flex-col justify-center px-6 pt-16 pb-8"
    >
      <div className="rise grid items-center gap-10 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow mb-6">
            <span className="accent">$</span> {t(hero.prompt)}
            <span className="caret ml-1 align-middle" />
          </p>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            {profile.name}
          </h1>

          <p className="mt-4 font-mono text-lg text-accent sm:text-xl">
            {t(profile.title)}
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {t(hero.tagline)}
          </p>

          <p className="mt-4 font-mono text-sm text-faint">{t(profile.location)}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent-dim"
            >
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent/60"
            >
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent/60"
            >
              <MailIcon className="h-4 w-4" /> {t({ pt: "Contato", en: "Contact" })}
            </a>
          </div>
        </div>

        <div className="order-first sm:order-last">
          <div className="relative h-40 w-40 sm:h-52 sm:w-52">
            <div className="absolute -inset-2 rounded-full border border-accent/20" />
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              priority
              sizes="(max-width: 640px) 10rem, 13rem"
              className="rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
