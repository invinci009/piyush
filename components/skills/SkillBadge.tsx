"use client";

interface SkillBadgeProps {
  name: string;
  level: string;
  description: string;
}

export function SkillBadge({ name, level, description }: SkillBadgeProps) {
  return (
    <div className="group relative p-4 bg-[var(--bg-surface)] border border-[var(--bg-border)] hover:border-[var(--accent-cyan)]/60 rounded-xl transition-all duration-200 hover:shadow-lg">
      <div className="flex items-center justify-between mb-2">
        <h5 className="font-mono text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
          {name}
        </h5>
        <span className="font-mono text-[10px] px-2 py-0.5 bg-[var(--bg-elevated)] text-[var(--accent-500)] border border-[var(--bg-border)] rounded-full">
          {level}
        </span>
      </div>

      <p className="font-body text-xs text-[var(--text-secondary)] leading-relaxed">
        {description}
      </p>
    </div>
  );
}
