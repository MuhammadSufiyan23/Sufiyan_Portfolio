"use client";

import { Download, FileText, ChevronDown, ChevronUp, Calendar, MapPin, Building2, Award } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/navigation";
import {
  resumeExperience,
  resumeEducation,
  resumeProjects,
  resumeSkills,
} from "@/data/resume";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function Resume() {
  const resumeHref = siteConfig.resumeUrl;
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    experience: true,
    education: true,
    projects: true,
    skills: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const formatDate = (dateStr: string) => {
    const [year, month] = dateStr.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  const SectionCard = ({
    title,
    icon: Icon,
    children,
    sectionKey,
    itemCount,
  }: {
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    children: React.ReactNode;
    sectionKey: string;
    itemCount?: number;
  }) => (
    <div className="rounded-2xl border border-border bg-card/50 overflow-hidden">
      <button
        type="button"
        onClick={() => toggleSection(sectionKey)}
        className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 hover:bg-card/70 transition-colors text-left"
        aria-expanded={expandedSections[sectionKey]}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background/60 text-accent">
            <Icon className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground sm:text-lg">{title}</h3>
            {itemCount !== undefined && (
              <p className="text-sm text-muted-foreground">{itemCount} {itemCount === 1 ? "item" : "items"}</p>
            )}
          </div>
        </div>
        {expandedSections[sectionKey] ? (
          <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform" />
        ) : (
          <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform" />
        )}
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          expandedSections[sectionKey] ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-5 pb-5 sm:px-6 sm:pb-6 border-t border-border/50">
          {children}
        </div>
      </div>
    </div>
  );

  const ExperienceItem = ({
    role,
    company,
    location,
    startDate,
    endDate,
    description,
    highlights,
    technologies,
  }: typeof resumeExperience[0]) => (
    <div className="relative pl-6 sm:pl-8 border-l border-border/50 last:border-0">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
        <div>
          <h4 className="text-base font-semibold text-foreground">{role}</h4>
          <p className="text-sm text-muted-foreground">{company}</p>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden />
            {formatDate(startDate)} – {endDate === "Present" ? "Present" : formatDate(endDate)}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {location}
          </span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-3">{description}</p>
      {highlights.length > 0 && (
        <ul className="space-y-1.5 mb-3">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-foreground/85">
              <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
      )}
      {technologies.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {technologies.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-[11px] text-foreground/80"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  const EducationItem = ({
    degree,
    institution,
    location,
    startDate,
    endDate,
    description,
    highlights,
  }: typeof resumeEducation[0]) => (
    <div className="relative pl-6 sm:pl-8 border-l border-border/50 last:border-0">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
        <div>
          <h4 className="text-base font-semibold text-foreground">{degree}</h4>
          <p className="text-sm text-muted-foreground">{institution}</p>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden />
            {formatDate(startDate)} – {formatDate(endDate)}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {location}
          </span>
        </div>
      </div>
      {description && <p className="text-sm text-muted-foreground mb-2">{description}</p>}
      {highlights && highlights.length > 0 && (
        <ul className="space-y-1">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-foreground/85">
              <Award className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  const ProjectItem = ({
    name,
    description,
    technologies,
    link,
    category,
  }: typeof resumeProjects[0]) => (
    <div className="rounded-xl border border-border bg-card/50 p-4 transition hover:border-foreground/20">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="text-base font-semibold text-foreground">{name}</h4>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer noopener"
            className="text-xs text-accent hover:underline flex-shrink-0"
          >
            View Project
          </a>
        )}
      </div>
      <p className="text-sm text-muted-foreground mb-3">{description}</p>
      <div className="flex flex-wrap gap-1.5">
        {technologies.map((t) => (
          <span
            key={t}
            className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-[11px] text-foreground/80"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <Section id="resume" className="border-t border-border/60">
      <div className="container-wide">
        <div className="mb-8">
          <div className="flex flex-col items-start gap-5 rounded-2xl border border-border bg-card/50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background/60 text-accent">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-foreground sm:text-lg">Resume</h2>
                <p className="text-sm text-muted-foreground">A concise overview of my skills, projects, and experience.</p>
              </div>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="View resume in a new tab"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full sm:w-auto"
              >
                View PDF
              </a>
              <a
                href={resumeHref}
                download
                aria-label="Download resume PDF"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full sm:w-auto"
              >
                <Download className="h-4 w-4" /> Download
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <SectionCard
            title="Experience"
            icon={Building2}
            sectionKey="experience"
            itemCount={resumeExperience.length}
          >
            <div className="space-y-6">
              {resumeExperience.map((exp, i) => (
                <ExperienceItem key={i} {...exp} />
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Education & Certifications"
            icon={Award}
            sectionKey="education"
            itemCount={resumeEducation.length}
          >
            <div className="space-y-6">
              {resumeEducation.map((edu, i) => (
                <EducationItem key={i} {...edu} />
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Featured Projects"
            icon={FileText}
            sectionKey="projects"
            itemCount={resumeProjects.length}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {resumeProjects.map((proj, i) => (
                <ProjectItem key={i} {...proj} />
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Technical Skills"
            icon={FileText}
            sectionKey="skills"
            itemCount={resumeSkills.length}
          >
            <div className="flex flex-wrap gap-2">
              {resumeSkills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/50 px-2.5 py-1.5 text-xs text-foreground/90"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </Section>
  );
}