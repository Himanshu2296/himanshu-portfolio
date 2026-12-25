"use client";

import { preload } from "react-dom";
import VoiceIntro from "./VoiceIntro";
import NeuralField from "./NeuralField";
import { ArrowDown, Pause, Play } from "lucide-react";
import { usePreferences, changePreferences } from "../layout/preferences";
import { useEffect, useRef, type ReactNode } from "react";
import "./hero.css";
import "./hero-footer.css";

export default function Hero({ children }: { children: ReactNode }) {
  preload("/images/himanshu.webp", { as: "image", fetchPriority: "high" });
  const scene = useRef<HTMLDivElement>(null);
  const { still } = usePreferences();
  const root = useRef<HTMLElement>(null);
  const frame = useRef<number | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  function reset() {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    pointer.current = null;
    root.current?.style.removeProperty("--field-x");
    root.current?.style.removeProperty("--field-y");
    scene.current?.style.removeProperty("--dx");
    scene.current?.style.removeProperty("--dy");
  }
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const motion = window.matchMedia("(min-width: 900px) and (min-aspect-ratio: 9/10) and (prefers-reduced-motion: no-preference)");
    let visible = true;
    function sync() {
      element?.setAttribute("data-offscreen", String(!visible || document.hidden));
      if (!visible || document.hidden || !motion.matches || still) reset();
    }
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer?.observe(element);
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      reset();
    };
  }, [still]);
  return (
    <section ref={root} data-still={still} id="top" tabIndex={-1} className="hj-hero" aria-labelledby="hero-name"
      onPointerMove={event => {
        if (still || event.pointerType !== "mouse" || document.hidden || !window.matchMedia("(min-width: 900px) and (min-aspect-ratio: 9/10) and (prefers-reduced-motion: no-preference)").matches) return;
        pointer.current = { x: event.clientX, y: event.clientY };
        if (frame.current !== null) return;
        frame.current = requestAnimationFrame(() => {
          frame.current = null;
          const element = root.current;
          const point = pointer.current;
          if (!element || !point || element.dataset.offscreen === "true" || element.dataset.still === "true") return;
          const rect = element.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = ((point.x - rect.left) / rect.width - .5) * 18;
          const y = ((point.y - rect.top) / rect.height - .5) * 12;
          element.style.setProperty("--field-x", -x + "px");
          element.style.setProperty("--field-y", -y + "px");
          scene.current?.style.setProperty("--dx", x + "px");
          scene.current?.style.setProperty("--dy", y + "px");
        });
      }}
      onPointerLeave={reset}>
      <div ref={scene} className="hj-art" aria-hidden="true" />
      <div className="hj-copy">{children}<VoiceIntro /><NeuralField /></div>
      <div className="hj-bottom">
        <a className="hj-scroll" href="#about" aria-label="Scroll to About me">
          <span className="hj-ring"><ArrowDown size={16} aria-hidden="true" /></span>
          About me
        </a>
        <button className="hj-toggle" type="button" onClick={() => {
          reset();
          changePreferences({ still: !still });
        }}>
          {still ? <Play size={13} /> : <Pause size={13} />}
          {still ? "Play effects" : "Pause effects"}
        </button>
      </div>
    </section>
  );
}
