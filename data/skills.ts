import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-genai",
    title: "AI & Generative AI",
    description:
      "Building LLM-powered applications, RAG systems, and agentic workflows.",
    skills: [
      { name: "Generative AI", icon: "Sparkles", level: "proficient" },
      { name: "Agentic AI", icon: "Bot", level: "familiar" },
      { name: "AI Agents", icon: "Cpu", level: "familiar" },
      { name: "RAG Applications", icon: "Database", level: "proficient" },
      { name: "Prompt Engineering", icon: "Wand2", level: "proficient" },
      { name: "LLM Applications", icon: "Brain", level: "proficient" },
      { name: "Embeddings", icon: "Network", level: "familiar" },
      { name: "AI API Integration", icon: "Plug", level: "proficient" },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    description: "Daily-use languages and the foundations of software work.",
    skills: [
      { name: "Python", icon: "Code2", level: "proficient" },
      { name: "JavaScript", icon: "Braces", level: "proficient" },
      { name: "TypeScript", icon: "FileCode", level: "proficient" },
      { name: "HTML", icon: "Hash", level: "proficient" },
      { name: "CSS", icon: "Palette", level: "proficient" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Modern, accessible, and responsive interface engineering.",
    skills: [
      { name: "React", icon: "Atom", level: "proficient" },
      { name: "Next.js", icon: "Frame", level: "proficient" },
      { name: "Tailwind CSS", icon: "PaintBucket", level: "proficient" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs, services, and the glue between models and users.",
    skills: [
      { name: "Node.js", icon: "Server", level: "proficient" },
      { name: "FastAPI", icon: "Zap", level: "familiar" },
      { name: "REST APIs", icon: "Cable", level: "proficient" },
    ],
  },
  {
    id: "data-infra",
    title: "Database & AI Infra",
    description: "Storing and retrieving structured and vector data.",
    skills: [
      { name: "PostgreSQL", icon: "Database", level: "proficient" },
      { name: "Neon", icon: "Cloud", level: "familiar" },
      { name: "Qdrant", icon: "Boxes", level: "familiar" },
      { name: "Vector Databases", icon: "Layers", level: "familiar" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description: "The day-to-day stack that keeps work moving.",
    skills: [
      { name: "Git", icon: "GitBranch", level: "proficient" },
      { name: "GitHub", icon: "Github", level: "proficient" },
      { name: "Vercel", icon: "Rocket", level: "proficient" },
      { name: "Claude Code", icon: "Terminal", level: "proficient" },
      { name: "Context7", icon: "BookOpen", level: "familiar" },
      { name: "Spec-Kit Plus", icon: "FileCode", level: "familiar" },
      { name: "Streamlit", icon: "LineChart", level: "familiar" },
    ],
  },
];
