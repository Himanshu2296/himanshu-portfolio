"use client";

import SkillBadge from "./SkillBadge";
import { useState } from "react";
import { technicalSkills } from "@/data/technicalSkills";
import "./technical-skills.css";

const filters = ["All", "Hands-on", "Exploring"] as const;

export default function TechnicalSkills() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const groups = technicalSkills.map((group, index) => ({
    ...group,
    number: String(index + 1).padStart(2, "0"),
    used: filter === "Exploring" ? [] : group.used,
    exploring: filter === "Hands-on" ? [] : group.exploring,
  })).filter(group => group.used.length + group.exploring.length > 0);

  return (
    <div id="skills" role="region" aria-labelledby="skills-title">
      <div className="ts-head">
        <h3 id="skills-title">Technical skills</h3>
        <div className="ts-filters" role="group" aria-label="Filter tools by experience">
          {filters.map(name => (
            <button key={name} type="button" aria-pressed={filter === name}
              aria-controls="skill-groups" onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{groups.length} categories shown for {filter}</p>
      <div className="ts-grid" id="skill-groups">
        {groups.map(group => (
          <article key={group.title}>
            <h4><span aria-hidden="true">{group.number}</span>{group.title}</h4>
            {filter === "All" && <p>{group.note}</p>}
            <Tools title="Hands-on" items={group.used} />
            <Tools title="Exploring" items={group.exploring} />
          </article>
        ))}
      </div>
    </div>
  );
}

function Tools({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="ts-list" data-level={title}>
      <strong>{title}</strong>
      <ul aria-label={title}>
        {items.map(item => <SkillBadge key={item} name={item} />)}
      </ul>
    </div>
  );
}
