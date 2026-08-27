"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectList } from "./ProjectList";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 max-w-[1280px] mx-auto px-6 md:px-12">
      <SectionLabel number="04" label="PROJECT SHOWCASE" />

      <div className="mb-12">
        <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
          Software & Artificial Intelligence Projects
        </h3>
        <p className="font-body text-base text-[var(--text-secondary)] max-w-2xl">
          Explore Piyush's AI systems, automated Python document engines, and full-stack web applications.
        </p>
      </div>

      <ProjectList />
    </section>
  );
}
