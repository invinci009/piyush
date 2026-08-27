"use client";

import { Project } from "@/lib/types";
import { X, Github, ExternalLink, FileText, CheckCircle2 } from "lucide-react";

interface ProjectPreviewProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectPreview({ project, onClose }: ProjectPreviewProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#050508]/80 backdrop-blur-md">
      <div
        className="relative w-full max-w-2xl bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-2xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] font-body text-[var(--text-primary)] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--bg-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)] transition-colors"
          aria-label="Close preview"
        >
          <X size={20} />
        </button>

        {/* Category Tag */}
        <span className="font-mono text-xs text-[var(--accent-500)] tracking-widest uppercase mb-2 inline-block">
          // {project.category} project
        </span>

        <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2 text-[var(--text-primary)]">
          {project.title}
        </h3>
        <p className="font-mono text-sm text-[var(--accent-cyan)] mb-6">{project.subtitle}</p>

        {/* Metrics Grid if available */}
        {project.metrics && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6 p-4 bg-[#080a14] border border-[var(--bg-border)] rounded-xl">
            {project.metrics.map((m, idx) => (
              <div key={idx}>
                <div className="font-mono text-xs text-[var(--text-secondary)]">{m.label}</div>
                <div className="font-display font-bold text-lg text-[var(--accent-500)]">{m.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Detailed Info */}
        <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-8">
          <p>{project.fullDetails || project.description}</p>
        </div>

        {/* Tech Stack Tags */}
        <div className="mb-8">
          <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
            Technology Stack:
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-3 py-1 bg-[var(--bg-elevated)] text-[var(--accent-500)] border border-[var(--bg-border)] rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[var(--bg-border)]">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-[var(--bg-elevated)] border border-[var(--bg-border)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--accent-500)] transition-colors rounded-sm flex items-center gap-2"
            >
              <Github size={16} /> View Repository
            </a>
          )}

          {project.demo && project.demo !== "#" && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-[var(--accent-500)] text-[#050508] text-xs font-mono font-bold transition-all rounded-sm shadow-[var(--glow-sm)] hover:shadow-[var(--glow-md)] flex items-center gap-2"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
