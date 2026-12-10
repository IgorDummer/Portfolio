"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { profile, ui } from "@/content/content";
import { useInView } from "./useInView";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export default function Contact() {
  const { t } = useLanguage();
  const [ref, inView] = useInView<HTMLUListElement>();

  const links = [
    { icon: MailIcon, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: GitHubIcon, label: "GitHub", value: "IgorDummer", href: profile.github },
    { icon: LinkedInIcon, label: "LinkedIn", value: "igor-dummer", href: profile.linkedin },
  ];

  return (
    <div>
      <p className="mb-8 max-w-2xl text-lg leading-relaxed text-muted">{t(ui.contactIntro)}</p>

      <ul ref={ref} data-in={inView} className="chips grid gap-3 md:grid-cols-3">
        {links.map(({ icon: Icon, label, value, href }, i) => (
          <li key={label} style={{ transitionDelay: `${i * 120}ms` }}>
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 rounded-lg border border-border bg-surface/40 p-5 transition hover:-translate-y-1 hover:border-accent/50"
            >
              <Icon className="h-5 w-5 text-accent transition-transform group-hover:scale-125 group-hover:-rotate-6" />
              <span className="font-mono text-xs text-faint">{label}</span>
              <span className="wrap-anywhere text-sm text-text">{value}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
