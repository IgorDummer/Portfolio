"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { profile, ui } from "@/content/content";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export default function Contact() {
  const { t } = useLanguage();

  const links = [
    { icon: MailIcon, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: GitHubIcon, label: "GitHub", value: "IgorDummer", href: profile.github },
    { icon: LinkedInIcon, label: "LinkedIn", value: "igor-dummer", href: profile.linkedin },
  ];

  return (
    <div className="max-w-2xl">
      <p className="mb-8 text-lg leading-relaxed text-muted">{t(ui.contactIntro)}</p>

      <ul className="grid gap-3 sm:grid-cols-3">
        {links.map(({ icon: Icon, label, value, href }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex flex-col gap-2 rounded-lg border border-border bg-surface/40 p-5 transition-colors hover:border-accent/50"
            >
              <Icon className="h-5 w-5 text-accent" />
              <span className="font-mono text-xs text-faint">{label}</span>
              <span className="break-all text-sm text-text">{value}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
