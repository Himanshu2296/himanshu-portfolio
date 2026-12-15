export type Project = {
  slug: string;
  title: string;
  category: "Generative AI" | "Computer vision" | "Machine learning" | "Automation";
  // Leave status unset until the development stage is confirmed.
  status?: "Planned" | "In progress" | "Prototype" | "Completed";
  featured: boolean;
  description: string;
  tags: string[];
  repository?: `https://${string}`;
  demo?: `https://${string}`;
  gallery?: { src: string; alt: string }[];
  caseStudy?: {
    problem: string;
    approach: string;
    contribution: string;
    architecture?: string[];
    results?: { metric: string; value: string; context: string }[];
  };
};

// Array order sets the display order. Omit missing URLs and unmeasured results.
export const projects: Project[] = [
  {
    slug: "jarvis",
    title: "JARVIS",
    category: "Generative AI",
    status: "In progress",
    featured: true,
    description: "A personal assistant that runs Qwen3 4B on my laptop through Ollama. I’m adding voice input and spoken replies to the Python chat interface.",
    tags: ["Python", "Ollama", "Qwen3 4B"],
  },
  {
    slug: "trafficguard-ai",
    title: "TrafficGuard AI",
    category: "Computer vision",
    featured: true,
    description: "A college project that tracks vehicles across video frames and flags possible traffic violations for review. Each flagged event pairs a snapshot with a log entry.",
    tags: ["YOLO", "ByteTrack", "Streamlit", "SQLite"],
  },
  {
    slug: "loan-approval-predictor",
    title: "Loan Approval Predictor",
    category: "Machine learning",
    featured: true,
    description: "A classification project exploring whether a model can predict the approval label in a dataset of loan applications.",
    tags: ["Classification", "Tabular data"],
    repository: "https://github.com/Himanshu2296/Loan-Approval-Predictor",
  },
  {
    slug: "local-llm-system",
    title: "Local LLM System",
    category: "Generative AI",
    status: "In progress",
    featured: true,
    description: "A local development setup for testing language models on Windows. I use a custom Modelfile to configure Qwen3 and a Python client to send prompts.",
    tags: ["Ollama", "Python", "Windows 11"],
  },
  {
    slug: "business-workflow-agent",
    title: "AI Business Workflow Agent",
    category: "Automation",
    status: "Planned",
    featured: false,
    description: "A proposed assistant for breaking a business request into steps and routing actions for review.",
    tags: ["AI agents", "Workflow automation"],
  },
  {
    slug: "instagram-content-automation",
    title: "Instagram Content Automation",
    category: "Automation",
    status: "Planned",
    featured: false,
    description: "A proposed n8n workflow for preparing daily posts for The Golden Page and publishing them after approval.",
    tags: ["n8n", "Content scheduling"],
  },
];

export const featuredProjects = projects.filter(project => project.featured);
export function getProjectBySlug(slug: string) {
  return projects.find(project => project.slug === slug);
}
