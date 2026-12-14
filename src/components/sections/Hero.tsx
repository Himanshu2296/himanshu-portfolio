"use client";

import { useRef, type ReactNode } from "react";
import "./hero.css";

export default function Hero({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  function move(x: number, y: number) {
    scene.current?.style.setProperty("--dx", x + "px");
    scene.current?.style.setProperty("--dy", y + "px");
  }
  return (
    <section id="top" className="hj-hero" aria-labelledby="hero-name"
      onPointerMove={event => {
        if (event.pointerType !== "mouse" || !window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)").matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        move(((event.clientX - rect.left) / rect.width - .5) * 18,
             ((event.clientY - rect.top) / rect.height - .5) * 12);
      }}
      onPointerLeave={() => move(0, 0)}>
      <div ref={scene} className="hj-art" aria-hidden="true" />
      <div className="hj-copy">{children}</div>
    </section>
  );
}
