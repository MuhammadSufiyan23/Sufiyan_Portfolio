import { Suspense } from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { Journey } from "@/components/sections/Journey";
import { Certifications } from "@/components/sections/Certifications";
import { Services } from "@/components/sections/Services";
import { Resume } from "@/components/sections/Resume";
import { ContactForm } from "@/components/sections/ContactForm";
import { GitHubSection, GitHubSectionSkeleton } from "@/components/sections/GitHubSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <ProjectsSection />
      <Journey />
      <Certifications />
      <Services />
      <Suspense fallback={<GitHubSectionSkeleton />}>
        <GitHubSection />
      </Suspense>
      <Resume />
      <ContactForm />
    </>
  );
}
