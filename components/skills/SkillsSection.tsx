"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { SKILL_CATEGORIES } from "@/lib/constants";
import { SkillBadge } from "./SkillBadge";
import { Code, Cpu, Globe, Terminal } from "lucide-react";

export function SkillsSection() {
  const categoryIcons = [
    <Code size={20} className="text-[var(--accent-500)]" key="c" />,
    <Cpu size={20} className="text-[var(--accent-cyan)]" key="ml" />,
    <Globe size={20} className="text-[var(--accent-violet)]" key="web" />,
    <Terminal size={20} className="text-[var(--warning)]" key="tools" />,
  ];

  return (
    <section id="skills" className="py-24 max-w-[1280px] mx-auto px-6 md:px-12 bg-[var(--bg-primary)]">
      <SectionLabel number="05" label="TECHNICAL MATRIX" />

      <div className="mb-12">
        <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
          Skills, Tools & Technologies
        </h3>
        <p className="font-body text-base text-[var(--text-secondary)] max-w-2xl">
          Core technical competencies across low-level programming, artificial intelligence, and full-stack web engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SKILL_CATEGORIES.map((category, idx) => (
          <div
            key={category.title}
            className="p-6 bg-[var(--bg-surface)]/50 border border-[var(--bg-border)] rounded-2xl backdrop-blur-md"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--bg-border)]">
              {categoryIcons[idx % categoryIcons.length]}
              <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {category.title}
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {category.skills.map((skill) => (
                <SkillBadge
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  description={skill.description}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
