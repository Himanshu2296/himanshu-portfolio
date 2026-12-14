// Each tuple is [milestone, completed]. Set true only after finishing the step.
// Counts measure these selected milestones, not proficiency.
type Track = {
  title: string;
  goal: string;
  steps: [string, boolean][];
};

export const learning: Track[] = [
  {
    title: "Local LLM engineering",
    goal: "Build a local chat interface for JARVIS.",
    steps: [
      ["Run Qwen3 4B through Ollama", true],
      ["Connect the model to Python", true],
      ["Customize the Ollama Modelfile", true],
      ["Build a multi-turn chat interface", false],
      ["Test conversation history and reset behavior", false],
    ],
  },
  {
    title: "Intelligent automation",
    goal: "Prepare a daily post for The Golden Page and ask for approval before publishing.",
    steps: [
      ["Install n8n locally", true],
      ["Schedule a daily draft", false],
      ["Test both approval and rejection paths", false],
    ],
  },
  {
    title: "Retrieval-augmented generation",
    goal: "Answer questions about my project notes and cite the source passage.",
    steps: [
      ["Split notes into searchable passages", false],
      ["Index embeddings and retrieve relevant passages", false],
      ["Check citations against the original notes", false],
    ],
  },
  {
    title: "Agentic AI",
    goal: "Build an assistant that chooses a tool based on the request.",
    steps: [
      ["Define tool inputs with Pydantic", false],
      ["Connect a calculator and a note search tool", false],
      ["Test ambiguous requests and tool failures", false],
    ],
  },
  {
    title: "LangGraph",
    goal: "Resume a paused workflow without repeating finished tasks.",
    steps: [
      ["Define the workflow state", false],
      ["Add a review step and conditional branches", false],
      ["Test recovery from a checkpoint", false],
    ],
  },
  {
    title: "Deep learning",
    goal: "Compare a small neural network against a simpler classifier.",
    steps: [
      ["Train a baseline on a labeled dataset", false],
      ["Train a PyTorch model on the same split", false],
      ["Compare errors on held-out examples", false],
    ],
  },
  {
    title: "AWS",
    goal: "Deploy a small Python application and monitor its resource use.",
    steps: [
      ["Set a budget alert", false],
      ["Deploy a test application", false],
      ["Review logs and remove test resources", false],
    ],
  },
];
