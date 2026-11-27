/**
 * Centralized type definitions for the portfolio.
 * Keep this file the single source of truth for shared shapes.
 */

export type ProjectCategory =
  | "ai"
  | "genai"
  | "web"
  | "frontend"
  | "backend"
  | "python"
  | "fullstack"
  | "devops"
  | "streamlit"
  | "cli"
  | "security"
  | "personal-development"
  | "api"
  | "typescript"
  | "cloud"
  | "deployment";

export interface ProjectImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  type: "demo" | "github" | "docs" | "case-study";
}

export interface ProjectSection {
  heading: string;
  body: string; // markdown-lite; \n\n for paragraphs, - for lists
  list?: string[];
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  category: ProjectCategory;
  categories?: ProjectCategory[]; // optional multi-tag
  technologies: string[];
  featured?: boolean;
  status?: "live" | "wip" | "archived";
  /** ISO date string */
  date: string;

  thumbnail: ProjectImage;
  hero?: ProjectImage;
  gallery?: ProjectImage[];

  links: ProjectLink[];

  overview: string;
  problem: string;
  solution: string;
  features: string[];
  architecture?: string;
  process?: string;
  challenges?: string;
  results?: string;
  lessons?: string;
}

export interface Skill {
  name: string;
  /** lucide-react icon name (kebab-free) */
  icon: string;
  level?: "learning" | "familiar" | "proficient";
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description?: string;
  skills: Skill[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  /** ISO date string */
  date: string;
  credentialId?: string;
  verificationUrl?: string;
  image?: string;
  description?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide-react icon
  technologies: string[];
  highlights: string[];
}

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
  icon: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string; // lucide-react icon
  username?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
