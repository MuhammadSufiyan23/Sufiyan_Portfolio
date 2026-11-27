"use client";

import { Search, X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types";

type Filter = "all" | ProjectCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI" },
  { id: "genai", label: "GenAI" },
  { id: "web", label: "Web" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "python", label: "Python" },
  { id: "fullstack", label: "Full Stack" },
];

interface ProjectFiltersProps {
  active: Filter;
  onChange: (filter: Filter) => void;
  query: string;
  onQuery: (value: string) => void;
  total: number;
  visible: number;
}

export function ProjectFilters({
  active,
  onChange,
  query,
  onQuery,
  total,
  visible,
}: ProjectFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2 rounded-md border border-border bg-card/60 px-3 py-2 transition focus-within:border-foreground/30 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background">
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search projects by name, description, or tech"
            aria-label="Search projects"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/80 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQuery("")}
              aria-label="Clear search"
              className="text-muted-foreground transition hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {visible} / {total} projects
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Project categories"
        className="-mx-1 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
      >
        {filters.map((f) => {
          const isActive = active === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(f.id)}
              className={cn(
                "relative shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isActive
                  ? "border-foreground/30 bg-foreground text-background"
                  : "border-border bg-card/40 text-muted-foreground hover:text-foreground",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-0 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{f.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
