"use client";

import { Project } from "@/lib/types";
import { ArrowUpRight, Github, ExternalLink, Sparkles } from "lucide-react";

interface ProjectListItemProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectListItem({ project, onSelect }: ProjectListItemProps) {
  return (
    <div
      onClick={() => onSelect(project)}
      className="group relative p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--bg-border)] hover:border-[var(--accent-500)]/60 rounded-2xl transition-all duration-300 cursor-pointer hover:shadow-2xl flex flex-col justify-between"
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-cyan)] px-2.5 py-1 bg-[var(--bg-elevated)] border border-[var(--bg-border)] rounded-full">
            {project.category}
          </span>

          {project.featured && (
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-500)] flex items-center gap-1">
              <Sparkles size={12} /> FEATURED
            </span>
          )}
        </div>

        {/* Title & Subtitle */}
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-500)] transition-colors mb-2">
          {project.title}
        </h4>
        <p className="font-mono text-xs text-[var(--text-secondary)] mb-4">{project.subtitle}</p>

        {/* Short Description */}
        <p className="font-body text-sm text-[var(--text-secondary)] mb-6 line-clamp-3 leading-relaxed">
          {project.description}
        </p>
      </div>

      <div>
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-2.5 py-0.5 bg-[var(--bg-elevated)] text-[var(--text-secondary)] rounded-sm border border-[var(--bg-border)]"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="font-mono text-[10px] px-2 py-0.5 text-[var(--text-secondary)]">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Footer Action */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--bg-border)] font-mono text-xs">
          <span className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
            Inspect System
          </span>
          <ArrowUpRight
            size={18}
            className="text-[var(--accent-500)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
          />
        </div>
      </div>
    </div>
  );
}
