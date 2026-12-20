export type JourneyEntry = {
  id: string;
  kind: "Education" | "Internship" | "Personal project" | "Activity";
  title: string;
  organization?: string;
  period?: string;
  summary?: string;
  highlights?: string[];
  visible: boolean;
};

export const education = {
  id: "biet-lucknow",
  kind: "Education",
  title: "B.Tech in Computer Science and Engineering",
  organization: "Bansal Institute of Engineering & Technology, Lucknow",
  period: "2024 – 2028",
  summary: "Specialization in Artificial Intelligence and Machine Learning.",
  visible: true,
} satisfies JourneyEntry;

export const internship = {
  id: "learndepth",
  kind: "Internship",
  title: "Machine Learning Intern",
  organization: "LearnDepth",
  period: "August – September 2026",
  visible: true,
} satisfies JourneyEntry;

// Display order follows this array. Add highlights only for work you can describe.
export const journey: JourneyEntry[] = [
  {
    id: "local-ai",
    kind: "Personal project",
    title: "Local LLM System",
    period: "2026 – Present",
    summary: "I built a Streamlit chat interface for a local language model and added conversation history and memory. I’m now working on retrieval from documents.",
    visible: true,
  },
  internship,
  education,
  // Confirm event titles and dates before enabling these entries.
  { id: "transformers", kind: "Activity", title: "From Tokens to Transformers",
    organization: "IIT Guwahati", visible: false },
  { id: "space-challenge", kind: "Activity", title: "National Space Challenge",
    organization: "IIT Kharagpur", visible: false },
];
