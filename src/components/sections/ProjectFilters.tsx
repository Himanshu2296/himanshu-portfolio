
import type { Project } from "@/data/projects";

import ProjectCard from "./ProjectCard";
import ProjectFilterControls from "./ProjectFilterControls";

import "./project-filters.css";
import "./project-motion.css";

export default function ProjectFilters({
  projects,
}: {
  projects: Project[];
}) {
  const cards = projects.map((project, index) => ({
    slug: project.slug,
    category: project.category,
    content: (
      <ProjectCard
        project={project}
        index={index}
      />
    ),
  }));

  return <ProjectFilterControls cards={cards} />;
}
