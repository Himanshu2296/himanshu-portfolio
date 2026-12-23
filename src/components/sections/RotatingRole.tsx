"use client";

import { useEffect, useState } from "react";
import { usePreferences } from "../layout/preferences";
import { Pause, Play } from "lucide-react";

const roles = [
  "AI & ML Developer",
  "Generative AI Developer",
  "Computer Vision Developer",
  "Python Developer",
];

export default function RotatingRole() {
  const { still } = usePreferences();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || still) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    function schedule() {
      window.clearInterval(timer);
      if (motion.matches) {
        setIndex(0);
      } else if (!document.hidden) {
        timer = window.setInterval(() => setIndex(i => (i + 1) % roles.length), 3500);
      }
    }
    schedule();
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [paused, still]);

  return (
    <div className="hj-role hj-rotation">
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
