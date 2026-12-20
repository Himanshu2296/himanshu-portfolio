"use client";

import { useEffect, useRef } from "react";
import { education, internship } from "@/data/journey";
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
        {education.visible && (
          <>I’m studying for a {education.title} at {education.organization}, with a focus on AI and machine learning.</>
        )}
        {internship.visible && (
          <>{" "}I worked as a <strong>{internship.title} at {internship.organization}</strong> ({internship.period}).</>
        )}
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
