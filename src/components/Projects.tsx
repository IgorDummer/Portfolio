"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { projects, type Project } from "@/content/content";
import { ArrowIcon } from "./icons";

// Desktop viewport the iframe renders at before being scaled down to fit.
const DESIGN_W = 1440;
const DESIGN_H = 900;

function domainOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const domain = domainOf(project.url);

  // Scale the fixed desktop-width iframe to whatever width the card gives us,
  // so the site always renders its desktop layout — never the tablet breakpoint.
  const frameWrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = frameWrap.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / DESIGN_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid gap-8 rounded-xl border border-border bg-surface/40 p-4 transition-colors hover:border-accent/50 sm:p-6 lg:grid-cols-[1.15fr_1fr] lg:items-center"
    >
      {/* Live preview inside a browser-style frame */}
      <div className="overflow-hidden rounded-lg border border-border bg-elevated">
        <div className="flex items-center gap-2 border-b border-border bg-bg/60 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 truncate font-mono text-xs text-faint">
            {domain}
          </span>
        </div>
        <div
          ref={frameWrap}
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: `${DESIGN_W} / ${DESIGN_H}` }}
        >
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          ) : (
            <iframe
              src={project.url}
              title={project.title}
              tabIndex={-1}
              aria-hidden
              loading="lazy"
              scrolling="no"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin"
              className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
              style={{
                width: DESIGN_W,
                height: DESIGN_H,
                transform: `scale(${scale})`,
              }}
            />
          )}
          {/* Click shield so the whole card stays a single link */}
          <span className="absolute inset-0" />
        </div>
      </div>

      {/* Meta */}
      <div>
        <div className="flex items-baseline gap-3">
          <h3 className="font-display text-2xl font-semibold transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          {project.year && (
            <span className="font-mono text-sm text-faint">{project.year}</span>
          )}
        </div>

        <p className="mt-3 leading-relaxed text-muted">{t(project.description)}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-border px-2 py-0.5 font-mono text-xs text-faint"
            >
              {tag}
            </li>
          ))}
        </ul>

        <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-sm text-accent transition-transform group-hover:translate-x-0.5">
          {t({ pt: "Ver site", en: "Visit site" })}
          <ArrowIcon className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  );
}

export default function Projects() {
  return (
    <div className="space-y-6">
      {projects.map((project) => (
        <ProjectCard key={project.url} project={project} />
      ))}
    </div>
  );
}
