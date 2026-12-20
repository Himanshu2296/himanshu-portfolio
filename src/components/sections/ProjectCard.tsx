import Image from "next/image";

import {
  ArrowUpRight,
  Bot,
  Cpu,
  ScanEye,
  ChartColumn,
  Workflow,
  Code2,
} from "lucide-react";

import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";

import "./project-card.css";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const designs = {
  jarvis: {
    icon: Bot,
    color: "#00E5FF",
  },

  "trafficguard-ai": {
    icon: ScanEye,
    color: "#10B981",
  },

  "loan-approval-predictor": {
    icon: ChartColumn,
    color: "#A78BFA",
  },

  "local-llm-system": {
    icon: Cpu,
    color: "#60A5FA",
  },
};

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  const design =
    designs[project.slug as keyof typeof designs] ?? {
      icon: Workflow,
      color: "#00E5FF",
    };

  const Icon = design.icon;
  const preview = project.gallery?.[0];

  return (
    <article
      id={project.slug}
      className="project-card"
      style={
        {
          "--project-color": design.color,
        } as CSSProperties
      }
    >
      <div className="project-preview">
        {preview ? (
          <Image
            src={preview.src}
            alt={preview.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="project-image"
          />
        ) : (
          <div
            className="project-artwork"
            aria-hidden="true"
          >
            <div className="project-grid-bg" />

            <div className="project-orbit orbit-one" />
            <div className="project-orbit orbit-two" />

            <div className="project-symbol">
              <Icon size={64} strokeWidth={1.4} />
            </div>

            <span className="project-art-label">
              PROJECT CONCEPT
            </span>
          </div>
        )}

        <span className="project-number">
          / {String(index + 1).padStart(2, "0")}
        </span>

        {project.status && (
          <span className="project-status">
            <span className="project-dot" />
            {project.status}
          </span>
        )}
      </div>

      <div className="project-content">
        <div className="project-category">
          {project.category}
        </div>

        <h3 className="project-title">
          {project.title}
        </h3>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        {(project.repository || project.demo) && (
          <div className="project-actions">
            {project.repository && (
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 size={18} />
                Source Code
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-demo"
              >
                Live Demo
                <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}