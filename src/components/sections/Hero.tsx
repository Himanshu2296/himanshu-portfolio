"use client";

import VoiceIntro from "./VoiceIntro";
import NeuralField from "./NeuralField";
import { ArrowDown, Pause, Play } from "lucide-react";
import { usePreferences, changePreferences } from "../layout/preferences";
import { useRef, type ReactNode } from "react";
import "./hero.css";
import "./hero-footer.css";

export default function Hero({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const { still } = usePreferences();
  function move(x: number, y: number) {
    const root = scene.current?.parentElement;
    root?.style.setProperty("--field-x", -x + "px");
    root?.style.setProperty("--field-y", -y + "px");
    scene.current?.style.setProperty("--dx", x + "px");
    scene.current?.style.setProperty("--dy", y + "px");
  }
  return (
    <section data-still={still} id="top" tabIndex={-1} className="hj-hero" aria-labelledby="hero-name"
      onPointerMove={event => {
        if (still || event.pointerType !== "mouse" || !window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)").matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        move(((event.clientX - rect.left) / rect.width - .5) * 18,
             ((event.clientY - rect.top) / rect.height - .5) * 12);
      }}
      onPointerLeave={() => move(0, 0)}>
      <div ref={scene} className="hj-art" aria-hidden="true" />
      <div className="hj-copy">{children}<VoiceIntro /><NeuralField /></div>
      <div className="hj-bottom">
        <a className="hj-scroll" href="#about" aria-label="Scroll to About me">
          <span className="hj-ring"><ArrowDown size={16} aria-hidden="true" /></span>
          About me
        </a>
        <button className="hj-toggle" type="button" onClick={() => {
          move(0, 0);
          changePreferences({ still: !still });
        }}>
          {still ? <Play size={13} /> : <Pause size={13} />}
          {still ? "Play effects" : "Pause effects"}
        </button>
      </div>
    </section>
  );
}
