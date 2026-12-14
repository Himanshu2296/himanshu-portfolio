"use client";

import { useEffect, useRef } from "react";
import "./biography.css";

export default function Biography() {
  const block = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = block.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      element.dataset.entered = "true";
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={block} className="hj-bio">
      <p>
        How much can an AI assistant do on my laptop? I’m finding out by
        building <strong>JARVIS</strong>, a personal assistant that runs Qwen3 4B
        locally through Ollama.
      </p>
      <p>
        I’m a third-year B.Tech student at Bansal Institute of Engineering &amp;
        Technology in Lucknow, specializing in AI and machine learning.
        I also worked as a <strong>Machine Learning Intern at LearnDepth</strong> from
        August to September 2026.
      </p>
      <p>
        In <strong>TrafficGuard AI</strong>, my college project, I’m exploring
        how to track a vehicle across video frames and flag possible traffic
        violations for review. The system uses YOLO to detect vehicles and
        ByteTrack to follow them.
      </p>
    </div>
  );
}
