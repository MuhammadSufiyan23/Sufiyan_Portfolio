import type { Metadata } from "next";
import { ProjectsSection } from "@/components/projects/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A focused collection of AI, RAG, and modern web projects by Muhammad Sufiyan.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsIndex() {
  return <ProjectsSection />;
}
