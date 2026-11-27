import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "ai-development",
    title: "AI Development",
    description:
      "AI-powered applications, intelligent assistants, and RAG systems tailored to your domain.",
    icon: "Brain",
    technologies: ["Python", "FastAPI", "Gemini", "OpenAI", "Qdrant"],
    highlights: [
      "Domain-grounded assistants",
      "Citation-backed answers",
      "Vector retrieval pipelines",
    ],
  },
  {
    id: "genai-integration",
    title: "Generative AI Integration",
    description:
      "Integrating modern AI APIs into your products with clean, typed contracts and observability.",
    icon: "Sparkles",
    technologies: ["LLM APIs", "Streaming", "Tool use", "Embeddings"],
    highlights: [
      "Streaming chat UIs",
      "Structured outputs",
      "Cost & latency aware design",
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications with a focus on performance and polish.",
    icon: "Globe",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    highlights: [
      "App Router architecture",
      "SEO & accessibility",
      "Production-ready builds",
    ],
  },
  {
    id: "python-development",
    title: "Python Development",
    description:
      "Python applications, automation scripts, and Streamlit dashboards for fast iteration.",
    icon: "Code2",
    technologies: ["Python", "Streamlit", "FastAPI", "Pandas"],
    highlights: [
      "Automation & scripting",
      "Data dashboards",
      "API prototyping",
    ],
  },
  {
    id: "api-integration",
    title: "API Integration",
    description:
      "Connecting applications with third-party APIs and AI services using clean, type-safe layers.",
    icon: "Plug",
    technologies: ["REST", "Webhooks", "OAuth", "Server actions"],
    highlights: [
      "Typed contracts",
      "Resilient retries",
      "Observability",
    ],
  },
  {
    id: "ui-development",
    title: "UI Development",
    description:
      "Polished, accessible, and responsive interfaces with thoughtful motion and typography.",
    icon: "Layout",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Radix"],
    highlights: [
      "Design-system first",
      "Accessible components",
      "Subtle motion",
    ],
  },
];
