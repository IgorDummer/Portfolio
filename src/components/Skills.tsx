"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { skillGroups, type SkillGroupData } from "@/content/content";

function SkillGroup({ group }: { group: SkillGroupData }) {
  const { t } = useLanguage();

  return (
    <div className="rounded-lg border border-border bg-surface/40 p-6">
      <p className="eyebrow mb-4">
        <span className="accent">#</span> {t(group.label)}
      </p>
      <ul className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-md border border-border bg-elevated px-3 py-1.5 font-mono text-sm text-text"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => (
        <SkillGroup key={group.label.en} group={group} />
      ))}
    </div>
  );
}
