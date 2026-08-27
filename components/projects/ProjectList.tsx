"use client";

import { useState } from "react";
import { Project } from "@/lib/types";
import { PROJECTS } from "@/lib/constants";
import { ProjectListItem } from "./ProjectListItem";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectList() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div>
      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((project) => (
          <ProjectListItem
            key={project.id}
            project={project}
            onSelect={(proj) => setSelectedProject(proj)}
          />
        ))}
      </div>

      {/* Project Drawer Modal */}
      <ProjectPreview
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
