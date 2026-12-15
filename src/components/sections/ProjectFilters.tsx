"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import "./project-filters.css";
import "./project-motion.css";

type Category = Project["category"] | "All";

function buildFilters(projects: Project[], selected: Category) {
  const categories: Category[] = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
  const filters = categories.map(label => ({
    label,
    count: label === "All" ? projects.length : projects.filter(p => p.category === label).length,
  }));
  const active = categories.includes(selected) ? selected : "All";
  const visible = projects.map((project, index) => ({project, index}))
    .filter(({project}) => active === "All" || project.category === active);
  return { filters, active, visible };
}

export default function ProjectFilters({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Category>("All");
  const { filters, active, visible } = buildFilters(projects, selected);

  const grid = useRef<HTMLDivElement>(null);
  const layoutKey = JSON.stringify([active, ...visible.map(({project}) => project.slug)]);

  useEffect(() => {
    const root = grid.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".hj-project-slot"));
    const seen = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        card.toggleAttribute("data-onscreen", entry.isIntersecting);
        if (!entry.isIntersecting || seen.has(card)) continue;
        seen.add(card);
        card.style.setProperty("--enter-delay", delay + "ms");
        card.toggleAttribute("data-enter", true);
        delay = Math.min(delay + 55, 165);
      }
    });
    for (const card of cards) {
      card.removeAttribute("data-enter");
      observer.observe(card);
    }
    const updateVisibility = () => root.toggleAttribute("data-background", document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [layoutKey]);

  if (!projects.length) return <p>No featured projects yet.</p>;

  return (
    <div className="hj-projects">
      <div className="hj-categories" role="group" aria-label="Filter featured projects">
        {filters.map(({label, count}) => (
          <button type="button" key={label} aria-pressed={active === label}
            aria-controls="featured-grid" onClick={() => setSelected(label)}>
            {label} <span>{count}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only" aria-atomic="true">
        {active}, showing {visible.length} of {projects.length} featured projects
      </p>
      <div ref={grid} className="projects-grid" id="featured-grid">
        {visible.map(({ project, index }) => (
          <div className="hj-project-slot" key={project.slug}>
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
}
