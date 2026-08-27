export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "ai" | "web" | "python" | "all";
  description: string;
  fullDetails: string;
  tags: string[];
  github?: string;
  demo?: string;
  paperUrl?: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: string; // e.g., "Advanced", "Proficient", "Intermediate"
    icon?: string;
    description: string;
  }[];
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
  type: "education" | "research" | "experience";
}
