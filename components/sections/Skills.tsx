"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Motion";
import { skillCategories } from "@/data/skills";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

const levelMap: Record<string, { label: string; tone: string }> = {
  proficient: {
    label: "Proficient",
    tone: "bg-accent/10 text-accent border-accent/20",
  },
  familiar: {
    label: "Familiar",
    tone: "bg-muted text-muted-foreground border-border",
  },
  learning: {
    label: "Learning",
    tone: "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400",
  },
};

export function Skills() {
  return (
    <Section id="skills" className="border-y border-border/60 bg-card/20">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Skills"
          title="Tools and technologies I work with."
          description="An honest, categorized view of what I use day-to-day. I prefer depth in fewer areas over shallow familiarity across many."
        />

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat) => (
            <RevealItem
              key={cat.id}
              className="rounded-xl border border-border bg-card/60 p-5 transition hover:border-foreground/20"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-foreground">
                  {cat.title}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {cat.skills.length} skills
                </span>
              </div>
              {cat.description && (
                <p className="mb-4 text-xs text-muted-foreground">
                  {cat.description}
                </p>
              )}
              <ul className="flex flex-wrap gap-2">
                {cat.skills.map((s) => {
                  const Icon = getIcon(s.icon);
                  const meta = s.level ? levelMap[s.level] : undefined;
                  return (
                    <li
                      key={s.name}
                      className={cn(
                        "group inline-flex items-center gap-1.5 rounded-md border border-border bg-background/50 px-2.5 py-1.5 text-xs text-foreground/90 transition hover:border-foreground/20 hover:bg-secondary",
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 text-accent" aria-hidden />
                      <span>{s.name}</span>
                      {meta && (
                        <span
                          className={cn(
                            "ml-1 hidden rounded-full border px-1.5 py-px text-[9px] uppercase tracking-wider sm:inline-flex",
                            meta.tone,
                          )}
                        >
                          {meta.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
