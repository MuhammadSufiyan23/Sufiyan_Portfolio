"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const demo = project.links.find((l) => l.type === "demo");
  const github = project.links.find((l) => l.type === "github");
  const caseStudy = project.links.find((l) => l.type === "case-study");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 14 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: index * 0.04 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card/50 transition-colors",
        "hover:border-foreground/20",
      )}
    >
      <Link
        href={caseStudy?.href ?? `/projects/${project.slug}`}
        className="block focus-visible:outline-none"
        aria-label={`Open case study: ${project.title}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
          <Image
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card/95 to-transparent" />
          {project.featured && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent">
              Featured
            </span>
          )}
          {project.status === "wip" && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-600 dark:text-amber-400">
              In progress
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="uppercase tracking-[0.16em]">{project.category}</span>
          <span>
            {new Date(project.date).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>

        <h3 className="mt-2 text-base font-semibold text-foreground sm:text-lg">
          <Link
            href={caseStudy?.href ?? `/projects/${project.slug}`}
            className="hover:underline underline-offset-4"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
          {project.shortDescription}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((t) => (
            <li
              key={t}
              className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-[11px] text-foreground/80"
            >
              {t}
            </li>
          ))}
          {project.technologies.length > 4 && (
            <li className="rounded-md px-2 py-0.5 text-[11px] text-muted-foreground">
              +{project.technologies.length - 4}
            </li>
          )}
        </ul>

        <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-sm">
          {caseStudy && (
            <Link
              href={caseStudy.href}
              className="inline-flex items-center gap-1 font-medium text-foreground transition hover:text-accent"
            >
              Case study
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          )}
          <span className="ml-auto flex items-center gap-1">
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.title} — GitHub`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            )}
            {demo && (
              <a
                href={demo.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.title} — Live demo`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition hover:text-foreground"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
