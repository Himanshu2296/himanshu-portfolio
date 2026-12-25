"use client";

import { useEffect, useRef, useState } from "react";
import { usePreferences } from "../layout/preferences";
import { Pause, Play } from "lucide-react";

const roles = [
  "AI & ML Developer",
  "Generative AI Developer",
  "Computer Vision Developer",
  "Python Developer",
];

export default function RotatingRole() {
  const root = useRef<HTMLDivElement>(null);
  const { still } = usePreferences();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || still) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let timer: number | undefined;
    function schedule() {
      window.clearInterval(timer);
      if (motion.matches) {
        setIndex(0);
      } else if (!document.hidden && visible) {
        timer = window.setInterval(() => setIndex(i => (i + 1) % roles.length), 3500);
      }
    }
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    if (root.current) observer?.observe(root.current);
    schedule();
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      observer?.disconnect();
      window.clearInterval(timer);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [paused, still]);

  return (
    <div ref={root} className="hj-role hj-rotation">
      <span className="sr-only">{roles.join(", ")}</span>
      <span className="hj-labels" aria-hidden="true">
        {roles.map((role, i) => (
          <span key={role} data-active={index === i}>{role}</span>
        ))}
      </span>
      {!still && <button type="button" aria-label={paused ? "Resume role rotation" : "Pause role rotation"}
        onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={13} /> : <Pause size={13} />}
      </button>}
    </div>
  );
}
