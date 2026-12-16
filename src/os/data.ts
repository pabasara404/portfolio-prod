// Single source of truth for the desktop site's content.
// Edit links and copy here; every window reads from this file.

export const PROFILE = {
  name: "Pabasara Kurera",
  shortName: "Pabasara",
  role: "AI Engineer",
  company: "Axonect",
  location: "Colombo",
  timeZone: "Asia/Colombo",
  // NOTE: the CV and the old site use different addresses / LinkedIn slugs.
  // Check which ones are current and keep only those here.
  email: "pabasara.kurera@gmail.com",
  linkedin: "https://www.linkedin.com/in/pabasara-sewwandi-kurera-475908210/",
  github: "https://github.com/pabasara404",
  cvUrl: "/Pabasara_Software_Engineer_CV.pdf",
  cvFileName: "Pabasara_Kurera_AI_Engineer_CV.pdf",
  openToWork: true,
};

export const ABOUT = {
  headline: ["Hi, I'm Pabasara.", "I build AI agents."],
  intro:
    "AI Engineer at Axonect, Colombo. Multi-agent orchestration, MCP servers and RAG on AWS Bedrock and Azure. A mechatronics background makes me obsess over reliability.",
};

export type Project = {
  id: string;
  title: string;
  where: string;
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  tint: { bg: string; icon: string };
};

export const PROJECTS: Project[] = [
  {
    id: "orchestration",
    title: "Multi-agent orchestration",
    where: "Axonect",
    summary: "LangGraph + BeeAI with evals and tracing.",
    problem:
      "Specialised agents had to cooperate reliably across workflow-style and supervisor-style execution, without losing visibility into what each agent did.",
    built: [
      "Graph-based workflows (LangGraph) and manager-driven coordination (BeeAI) in one platform",
      "Observability, evaluation tracking and caching for cross-agent runs",
      "Multi-cloud LLM routing through a LiteLLM proxy (AWS Bedrock, Azure Foundry)",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "BeeAI", "PostgreSQL", "Redis", "MinIO", "LiteLLM"],
    tint: { bg: "#F3EEFF", icon: "#A78BFA" },
  },
  {
    id: "genix",
    title: "Genix MCP agent",
    where: "Axiata Digital Labs",
    summary: "Requirement docs in, production code out.",
    problem:
      "Turning Business Requirement Documents into working services took weeks of manual hand-off between analysts and developers.",
    built: [
      "CLI bot that ingests BRDs and generates code artifacts with spec-driven development",
      "MCP servers (FastMCP) giving LLMs safe access to internal APIs and databases",
      "LLM proxy server, automated knowledge-base training and TMF-compliant Swagger integrations",
    ],
    stack: ["Python", "LangChain", "MCP", "FastAPI", "Redis", "Qdrant"],
    tint: { bg: "#F5F0FF", icon: "#C4B5FD" },
  },
  {
    id: "vscode",
    title: "VS Code agent plugin",
    where: "Axonect",
    summary: "Spec-driven dev with human approval in the IDE.",
    problem:
      "Developers wanted agent help inside the editor, but with a person approving each step and structured, reviewable outputs.",
    built: [
      "Multi-agent workflows (DeepAgents / LangGraph) running from a VS Code extension",
      "Human-in-the-loop approval before any artifact is written",
      "Generates BRDs, specs and microservice plans from natural language",
    ],
    stack: ["TypeScript", "Python", "DeepAgents", "LangGraph", "LiteLLM"],
    tint: { bg: "#F5F3FF", icon: "#7C3AED" },
  },
  {
    id: "rag",
    title: "Docs RAG assistant",
    where: "Axonect",
    summary: "Source-cited answers over platform manuals.",
    problem: "Support teams spent too long searching user manuals for answers.",
    built: [
      "RAG pipeline over the DTE platform's manuals and documentation",
      "Answers cite their sources so support staff can verify them",
      "Context-engineering and evaluation to keep answers grounded",
    ],
    stack: ["Python", "LangChain", "Qdrant", "ChromaDB", "Azure OpenAI"],
    tint: { bg: "#F3EEFF", icon: "#8B5CF6" },
  },
  {
    id: "rpm",
    title: "Remote patient monitoring",
    where: "USJ research · Best Oral Presentation, ICIET 2025",
    summary: "Wearable sensors + a RAG assistant for clinicians.",
    problem: "Knee-replacement patients needed monitoring at home, not only during clinic visits.",
    built: [
      "ESP32 wearables streaming gait, pressure and motion data over MQTT",
      "Analysis with pretrained models on ThingSpeak data",
      "RAG-based assistant giving clinicians real-time insight",
    ],
    stack: ["ESP32", "MQTT", "Python", "Flask", "Vue.js", "RAG"],
    tint: { bg: "#F5F0FF", icon: "#DDD6FE" },
  },
  {
    id: "fabric",
    title: "Fabric guiding system",
    where: "MAS Design Studio",
    summary: "Line camera + PD-controlled steppers.",
    problem: "Fabric drifted off-line during automated sewing, causing defects.",
    built: [
      "Automatic linear guiding system with a line-scan camera",
      "PD-controlled stepper motors for real-time correction",
      "IoT dashboard with ThingsBoard and Node-RED",
    ],
    stack: ["ESP32", "C++", "OpenCV", "Node-RED", "ThingsBoard"],
    tint: { bg: "#F5F3FF", icon: "#6D28D9" },
  },
];

export const SKILLS = ["agents/", "mcp/", "rag/", "evals/", "hardware/"];

export type QA = { q: string; a: string; keys: string[] };

// The "ask my agent" window answers from this list (no server, no API key).
export const QA_LIST: QA[] = [
  {
    q: "What do you build?",
    a: "Production multi-agent systems: LangGraph and BeeAI orchestration, MCP servers and clients, and RAG pipelines with evaluation and tracing.",
    keys: ["build", "work on", "agents", "make"],
  },
  {
    q: "Your stack?",
    a: "LangGraph, LangChain, DeepAgents, FastMCP, LiteLLM, AWS Bedrock, Azure OpenAI, Qdrant, ChromaDB, FastAPI, PostgreSQL and Redis.",
    keys: ["stack", "tech", "tool", "language", "python", "framework", "skill"],
  },
  {
    q: "Hiring?",
    a: `Yes, I'm open to AI engineering roles. The quickest way to reach me is ${PROFILE.email}, or LinkedIn.`,
    keys: ["hire", "hiring", "job", "role", "open", "available", "contact", "email", "reach"],
  },
  {
    q: "Background?",
    a: "BTech in Mechatronics (USJ) and a BIT from UCSC. Before AI I worked on industrial automation at MAS, which is why I care about reliability and observability.",
    keys: ["background", "education", "degree", "study", "university", "mechatronics"],
  },
  {
    q: "MCP experience?",
    a: "I've built an MCP client for tool and agent communication, and FastMCP servers that give LLMs secure access to internal APIs and databases like MySQL and Qdrant.",
    keys: ["mcp", "model context", "protocol", "fastmcp"],
  },
];

export const FALLBACK_ANSWER =
  "Good question. I only know what's on my CV, so try one of the suggestions, or email me and the real Pabasara will answer.";
