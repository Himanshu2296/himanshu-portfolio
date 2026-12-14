"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiPython, SiTypescript, SiNextdotjs, SiReact, SiTailwindcss,
  SiNumpy, SiPandas, SiScikitlearn, SiPytorch, SiTensorflow,
  SiOllama, SiHuggingface, SiOpencv, SiSqlite, SiGit,
  SiGithub, SiJupyter, SiLangchain,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { FiGitBranch, FiActivity, FiBox, FiCpu, FiDatabase, FiLayers, FiTarget, FiTrendingUp } from "react-icons/fi";
import "./skill-badge.css";

const badges: Record<string, [IconType, string, string]> = {
  Python: [SiPython, "#ffda55", "Write scripts, train models and connect AI services."],
  TypeScript: [SiTypescript, "#61aaff", "Catch type errors in JavaScript code before it runs."],
  "Next.js": [SiNextdotjs, "#ffffff", "Build React pages with routing and server rendering."],
  React: [SiReact, "#61dafb", "Build reusable, interactive interface components."],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8", "Style responsive layouts with utility classes."],
  NumPy: [SiNumpy, "#76bdff", "Perform numerical calculations on arrays."],
  Pandas: [SiPandas, "#c8afff", "Clean, join and summarize tabular data."],
  "scikit-learn": [SiScikitlearn, "#ffab51", "Train and evaluate machine learning models."],
  Seaborn: [FiTrendingUp, "#8bd9dc", "Plot distributions and relationships in datasets."],
  PyTorch: [SiPytorch, "#ff7357", "Build neural networks with tensors and automatic differentiation."],
  TensorFlow: [SiTensorflow, "#ffac42", "Train and deploy machine learning models."],
  Ollama: [SiOllama, "#ffffff", "Run language models locally and call them from Python."],
  "Qwen3 4B": [FiCpu, "#a998ff", "The language model behind my local JARVIS assistant."],
  LangChain: [SiLangchain, "#83e1ce", "Connect language models to tools and data sources."],
  "Hugging Face": [SiHuggingface, "#ffcf38", "Find pretrained models and datasets."],
  YOLO: [FiTarget, "#65eaff", "Locate and classify objects in individual video frames."],
  ByteTrack: [FiActivity, "#a699ff", "Match detections across frames to track moving objects."],
  OpenCV: [SiOpencv, "#8fda75", "Process images and video frames."],
  n8n: [FiGitBranch, "#ff8195", "Connect apps using triggers and workflow steps."],
  "AI agents": [FiBox, "#bda6ff", "Use a model to choose tools and carry out tasks."],
  SQLite: [SiSqlite, "#61c7ff", "Store and query records in a local database file."],
  "Vector databases": [FiDatabase, "#9cadff", "Find similar items by searching their embeddings."],
  AWS: [FaAws, "#ffae42", "Host applications and manage cloud resources."],
  Git: [SiGit, "#ff765c", "Track changes to code and merge branches."],
  GitHub: [SiGithub, "#ffffff", "Host repositories and review code changes."],
  "VS Code": [VscVscode, "#52b8ff", "Edit, run and debug code."],
  Jupyter: [SiJupyter, "#ff9955", "Explore data in notebooks with code, notes and charts."],
};

export default function SkillBadge({ name }: { name: string }) {
  const [Icon, accent, description] = badges[name] ?? [FiLayers, "#75eaff", name];
  const id = useId();
  const ref = useRef<HTMLLIElement>(null);
  const [mode, setMode] = useState<"closed" | "preview" | "pinned">("closed");
  const open = mode !== "closed";

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!ref.current?.contains(event.target as Node)) setMode("closed");
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setMode("closed");
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <li className="hj-skill" ref={ref} style={{"--accent": accent} as CSSProperties}
      onPointerEnter={e => {
        if (e.pointerType === "mouse" && !open) setMode("preview");
      }}
      onPointerLeave={() => { if (mode === "preview" && !ref.current?.querySelector(":focus-visible")) setMode("closed"); }}>
      <button type="button" aria-describedby={id} aria-pressed={mode === "pinned"}
        onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setMode("preview"); }}
        onBlur={() => setMode("closed")}
        onClick={() => setMode(mode === "pinned" ? "closed" : "pinned")}>
        <Icon aria-hidden="true" size={18} />{name}
      </button>
      <span id={id} role="tooltip" hidden={!open}>{description}</span>
    </li>
  );
}
