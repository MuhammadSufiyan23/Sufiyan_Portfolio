"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { services } from "@/data/services";
import { getIcon } from "@/lib/icons";
import { RevealGroup, RevealItem } from "@/components/ui/Motion";

export function Services() {
  return (
    <Section id="services" className="border-y border-border/60 bg-card/20">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Services"
          title="What I can help you build."
          description="A clear list of the work I take on — from AI features to polished web products."
        />

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = getIcon(s.icon);
            return (
              <RevealItem
                key={s.id}
                className="group relative flex flex-col rounded-xl border border-border bg-card/50 p-5 transition hover:border-foreground/20"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background/60 text-accent transition group-hover:border-accent/40">
                  <Icon className="h-4 w-4" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {s.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-foreground/85">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        aria-hidden
                        className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {s.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-[11px] text-foreground/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </Section>
  );
}
