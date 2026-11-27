import type { Skill, ProjectCategory } from "@/types";

export interface ResumeExperience {
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  description?: string;
  highlights?: string[];
}

export interface ResumeProject {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  category: ProjectCategory;
}

export const resumeExperience: ResumeExperience[] = [
  {
    role: "AI Student & Developer",
    company: "Self-Directed / Freelance",
    location: "Remote",
    startDate: "2023-01",
    endDate: "Present",
    description:
      "Building intelligent applications, modern web experiences, and clean end-to-end software. Focused on Generative AI, RAG systems, and agentic workflows paired with strong full-stack foundations.",
    highlights: [
      "Developed 12+ projects spanning AI, full-stack web, and developer tools",
      "Built RAG pipelines with vector databases (Qdrant) and LLM integrations",
      "Created production-ready applications with Next.js, TypeScript, and Tailwind CSS",
      "Experimenting with Physical AI, Vision-Language-Action systems, and advanced agent patterns",
    ],
    technologies: [
      "Python",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Qdrant",
      "OpenAI API",
      "LangChain",
      "Streamlit",
      "FastAPI",
    ],
  },
  {
    role: "Canva Freelancing Trainee",
    company: "NextGen Digital University",
    location: "Remote",
    startDate: "2025-09",
    endDate: "2025-10",
    description:
      "One-month intensive training program under mentorship of Zain Ali, focusing on Canva-based graphic design, creative content creation, and freelance design workflows.",
    highlights: [
      "Mastered Canva Pro features for professional design workflows",
      "Learned client communication and project delivery processes",
      "Built portfolio of freelance-ready design assets",
    ],
    technologies: ["Canva", "Graphic Design", "Content Creation", "Freelancing"],
  },
];

export const resumeEducation: ResumeEducation[] = [
  {
    degree: "GIAIC – AI & Computing",
    institution: "Governor Initiative for Artificial Intelligence and Computing",
    location: "Pakistan",
    startDate: "2024-01",
    endDate: "Present",
    description: "Comprehensive program covering Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, and modern computing paradigms.",
    highlights: ["Generative AI & LLMs", "Machine Learning & Deep Learning", "AI Agents & RAG Systems", "Python for AI/ML", "In Progress"],
  },
  {
    degree: "DAE – Software Technology",
    institution: "Sindh Board of Technical Education (SBTE)",
    location: "Pakistan",
    startDate: "2022-01",
    endDate: "Present",
    description: "Diploma of Associate Engineering in Software Technology covering programming, databases, web development, and software engineering fundamentals.",
    highlights: ["Programming Fundamentals", "Data Structures & Algorithms", "Database Management Systems", "Web Technologies", "Software Engineering", "Currently Studying"],
  },
  {
    degree: "Intermediate – Pre-Engineering",
    institution: "Higher Secondary School Certificate (HSSC)",
    location: "Pakistan",
    startDate: "2020-01",
    endDate: "2022-12",
    description: "Pre-Engineering stream with focus on Mathematics, Physics, and Chemistry — foundation for technical education.",
    highlights: ["Mathematics", "Physics", "Chemistry", "Completed"],
  },
  {
    degree: "Matriculation (Science)",
    institution: "Secondary School Certificate (SSC)",
    location: "Pakistan",
    startDate: "2018-01",
    endDate: "2020-12",
    description: "Science stream with focus on Biology, Chemistry, Physics, and Mathematics.",
    highlights: ["Biology", "Chemistry", "Physics", "Mathematics", "Completed"],
  },
  {
    degree: "HTML, CSS & JavaScript for Web Developers",
    institution: "The Digital Adda",
    location: "Online",
    startDate: "2024-05",
    endDate: "2024-05",
    description: "Certification program covering webpage structure with HTML, styling and layouts with CSS, and interactive functionality using JavaScript.",
    highlights: ["Web development fundamentals", "Responsive design principles", "DOM manipulation with JavaScript"],
  },
  {
    degree: "TypeScript Test – Certificate of Achievement",
    institution: "ProProfs Quiz Maker",
    location: "Online",
    startDate: "2024-05",
    endDate: "2024-05",
    description: "Achieved a perfect score of 100/100, demonstrating strong understanding of TypeScript concepts and programming fundamentals.",
    highlights: ["TypeScript syntax and type systems", "Core development principles", "Perfect score: 100/100"],
  },
  {
    degree: "Canva Freelancing – 1 Month Training",
    institution: "NextGen Digital University",
    location: "Online",
    startDate: "2025-09",
    endDate: "2025-09",
    description: "Successfully participated in a one-month Canva Freelancing course under the expert mentorship of Zain Ali.",
    highlights: ["Canva-based graphic design", "Creative content creation", "Freelance design workflows"],
  },
];

export const resumeProjects: ResumeProject[] = [
  {
    name: "AI RAG Chatbot",
    description: "Retrieval-Augmented Generation chatbot with vector search and LLM integration",
    technologies: ["Python", "LangChain", "Qdrant", "OpenAI", "FastAPI"],
    category: "ai",
  },
  {
    name: "Personal Library Manager",
    description: "Full-stack application for tracking and organizing personal book collections",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    category: "fullstack",
  },
  {
    name: "Growth Mindset Challenge App",
    description: "Daily habit tracker with progress visualization and streak management",
    technologies: ["React", "TypeScript", "Tailwind CSS", "LocalStorage"],
    category: "web",
  },
  {
    name: "Physical AI Humanoid Robotics Textbook",
    description: "Educational platform for Physical AI and robotics learning",
    technologies: ["Next.js", "TypeScript", "Three.js", "GSAP"],
    category: "ai",
  },
];

export const resumeSkills: Skill[] = [
  { name: "Python", icon: "code", level: "proficient" },
  { name: "TypeScript", icon: "code", level: "proficient" },
  { name: "JavaScript", icon: "code", level: "proficient" },
  { name: "React", icon: "code", level: "proficient" },
  { name: "Next.js", icon: "code", level: "proficient" },
  { name: "Tailwind CSS", icon: "code", level: "proficient" },
  { name: "Node.js", icon: "server", level: "familiar" },
  { name: "FastAPI", icon: "server", level: "proficient" },
  { name: "PostgreSQL", icon: "database", level: "familiar" },
  { name: "Qdrant", icon: "database", level: "familiar" },
  { name: "LangChain", icon: "bot", level: "proficient" },
  { name: "OpenAI API", icon: "bot", level: "proficient" },
  { name: "Streamlit", icon: "layout", level: "proficient" },
  { name: "Prisma", icon: "database", level: "familiar" },
  { name: "Git", icon: "git-branch", level: "proficient" },
  { name: "Docker", icon: "box", level: "learning" },
  { name: "AWS", icon: "cloud", level: "learning" },
  { name: "Three.js", icon: "cube", level: "familiar" },
  { name: "GSAP", icon: "zap", level: "familiar" },
  { name: "Framer Motion", icon: "move", level: "proficient" },
];