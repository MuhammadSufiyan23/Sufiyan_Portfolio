"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters } from "./ProjectFilters";
import type { Project, ProjectCategory } from "@/types";

type Filter = "all" | ProjectCategory;

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p: Project) => {
      const cats = [p.category, ...(p.categories ?? [])];
      const matchFilter = filter === "all" || cats.includes(filter);
      if (!matchFilter) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.shortDescription,
        p.overview,
        p.category,
        ...(p.categories ?? []),
        ...p.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query]);

  return (
    <Section id="projects">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work, in detail."
          description="A focused set of projects spanning AI, RAG, and modern web work. Each project has its own case study."
        />

        <ProjectFilters
          active={filter}
          onChange={setFilter}
          query={query}
          onQuery={setQuery}
          total={projects.length}
          visible={filtered.length}
        />

        <div className="mt-8 min-h-[200px]">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/30 px-6 py-14 text-center"
              >
                <Search className="h-6 w-6 text-muted-foreground" aria-hidden />
                <h3 className="mt-3 text-sm font-semibold text-foreground">
                  No matching projects
                </h3>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                  Try a different search term or clear the active filter to see
                  all projects.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                  className="mt-4 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition hover:bg-secondary"
                >
                  Reset filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                layout
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((p, i) => (
                  <ProjectCard key={p.slug} project={p} index={i} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
