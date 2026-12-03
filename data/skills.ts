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
      { name: "Claude Code", icon: "Terminal", level: "proficient" },
      { name: "Vibe Coding", icon: "Zap", level: "proficient" },
    ],
  },
  {
    id: "programming",
    title: "Software & Web Development",
    description: "Languages, frameworks, and tools for modern software development.",
    skills: [
      { name: "Python", icon: "Code2", level: "proficient" },
      { name: "JavaScript", icon: "Braces", level: "proficient" },
      { name: "TypeScript", icon: "FileCode", level: "proficient" },
      { name: "HTML", icon: "Hash", level: "proficient" },
      { name: "CSS", icon: "Palette", level: "proficient" },
      { name: "React", icon: "Atom", level: "proficient" },
      { name: "Next.js", icon: "Frame", level: "proficient" },
      { name: "Tailwind CSS", icon: "PaintBucket", level: "proficient" },
      { name: "Node.js", icon: "Server", level: "proficient" },
      { name: "FastAPI", icon: "Zap", level: "familiar" },
      { name: "Git", icon: "GitBranch", level: "proficient" },
    ],
  },
  {
    id: "productivity",
    title: "Productivity & Office Tools",
    description: "Essential tools for documentation, planning, and professional work.",
    skills: [
      { name: "Microsoft Word", icon: "FileText", level: "proficient" },
      { name: "Microsoft Excel", icon: "FileText", level: "proficient" },
      { name: "Microsoft PowerPoint", icon: "FileText", level: "proficient" },
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "Driving growth through strategic content and advertising.",
    skills: [
      { name: "Social Media Marketing", icon: "Megaphone", level: "proficient" },
      { name: "Ads Management", icon: "Instagram", level: "proficient" },
      { name: "Content Creation", icon: "Pencil", level: "proficient" },
      { name: "Canva", icon: "Palette", level: "proficient" },
    ],
  },
];
