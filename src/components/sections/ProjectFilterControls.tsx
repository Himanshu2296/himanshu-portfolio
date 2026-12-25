
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { Project } from "@/data/projects";

type Category = Project["category"] | "All";

type Card = {
  slug: string;
  category: Project["category"];
  content: ReactNode;
};

export default function ProjectFilterControls({
  cards,
}: {
  cards: Card[];
}) {
  const [selected, setSelected] =
    useState<Category>("All");

  const grid = useRef<HTMLDivElement>(null);

  const categories: Category[] = [
    "All",
    ...Array.from(
      new Set(cards.map(card => card.category))
    ),
  ];

  const active = categories.includes(selected)
    ? selected
    : "All";

  const visible = cards.filter(
    card =>
      active === "All" ||
      card.category === active
  );

  const layoutKey = JSON.stringify([
    active,
    ...visible.map(card => card.slug),
  ]);

  useEffect(() => {
    const root = grid.current;

    if (
      !root ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const slots = Array.from(
      root.querySelectorAll<HTMLElement>(
        ".hj-project-slot"
      )
    );

    const seen = new Set<Element>();

    const observer = new IntersectionObserver(
      entries => {
        let delay = 0;

        for (const entry of entries) {
          const card = entry.target as HTMLElement;

          card.toggleAttribute(
            "data-onscreen",
            entry.isIntersecting
          );

          if (
            !entry.isIntersecting ||
            seen.has(card)
          ) {
            continue;
          }

          seen.add(card);

          card.style.setProperty(
            "--enter-delay",
            `${delay}ms`
          );

          card.toggleAttribute("data-enter", true);

          delay = Math.min(delay + 55, 165);
        }
      }
    );

    for (const card of slots) {
      card.removeAttribute("data-enter");
      observer.observe(card);
    }

    const updateVisibility = () => {
      root.toggleAttribute(
        "data-background",
        document.hidden
      );
    };

    updateVisibility();

    document.addEventListener(
      "visibilitychange",
      updateVisibility
    );

    return () => {
      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        updateVisibility
      );
    };
  }, [layoutKey]);

  if (!cards.length) {
    return <p>No featured projects yet.</p>;
  }

  return (
    <div className="hj-projects">
      <div
        className="hj-categories"
        role="group"
        aria-label="Filter featured projects"
      >
        {categories.map(label => {
          const count =
            label === "All"
              ? cards.length
              : cards.filter(
                  card => card.category === label
                ).length;

          return (
            <button
              key={label}
              type="button"
              aria-pressed={active === label}
              aria-controls="featured-grid"
              onClick={() => setSelected(label)}
            >
              {label} <span>{count}</span>
            </button>
          );
        })}
      </div>

      <p
        role="status"
        className="sr-only"
        aria-atomic="true"
      >
        {active}, showing {visible.length} of{" "}
        {cards.length} featured projects
      </p>

      <div
        ref={grid}
        className="projects-grid"
        id="featured-grid"
      >
        {visible.map(card => (
          <div
            className="hj-project-slot"
            key={card.slug}
          >
            {card.content}
          </div>
        ))}
      </div>
    </div>
  );
}
