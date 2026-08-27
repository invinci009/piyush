"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { TIMELINE_ITEMS } from "@/lib/constants";
import { GraduationCap, BookOpen, Award, CheckCircle2 } from "lucide-react";

export function TimelineSection() {
  const getIcon = (type: string) => {
    switch (type) {
      case "education":
        return <GraduationCap size={18} className="text-[var(--accent-500)]" />;
      case "research":
        return <BookOpen size={18} className="text-[var(--accent-cyan)]" />;
      default:
        return <Award size={18} className="text-[var(--accent-violet)]" />;
    }
  };

  return (
    <section id="timeline" className="py-24 max-w-[1280px] mx-auto px-6 md:px-12">
      <SectionLabel number="06" label="EXPERIENCE & MILESTONES" />

      <div className="mb-12">
        <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
          Education & Academic Journey
        </h3>
        <p className="font-body text-base text-[var(--text-secondary)] max-w-2xl">
          Timeline of degree pursuit at NIST University, research publications, and technical achievements.
        </p>
      </div>

      <div className="relative border-l-2 border-[var(--bg-border)] ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
        {TIMELINE_ITEMS.map((item) => (
          <div key={item.id} className="relative group">
            {/* Circle Node on Timeline */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-8 h-8 rounded-full bg-[var(--bg-surface)] border-2 border-[var(--accent-500)] flex items-center justify-center shadow-[var(--glow-sm)] group-hover:scale-110 transition-transform">
              {getIcon(item.type)}
            </div>

            {/* Main Card */}
            <div className="p-6 bg-[var(--bg-surface)] border border-[var(--bg-border)] hover:border-[var(--accent-500)]/60 rounded-2xl transition-all duration-200">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs font-bold text-[var(--accent-500)]">
                  {item.year}
                </span>
                <span className="font-mono text-[10px] uppercase px-2.5 py-0.5 bg-[var(--bg-elevated)] text-[var(--text-secondary)] rounded-full border border-[var(--bg-border)]">
                  {item.type}
                </span>
              </div>

              <h4 className="font-display text-xl font-bold text-[var(--text-primary)] mb-1">
                {item.title}
              </h4>
              <p className="font-mono text-xs text-[var(--accent-cyan)] mb-4">
                {item.organization} • {item.location}
              </p>

              <p className="font-body text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                {item.description}
              </p>

              <div className="space-y-1.5 pt-3 border-t border-[var(--bg-border)]">
                {item.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-mono text-[var(--text-primary)]">
                    <CheckCircle2 size={14} className="text-[var(--accent-500)] flex-shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
