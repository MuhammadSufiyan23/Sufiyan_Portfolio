"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { journey } from "@/data/journey";
import { getIcon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Motion";

export function Journey() {
  return (
    <Section id="journey" className="border-y border-border/60 bg-card/20">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Journey"
          title="Learning & development path."
          description="A timeline of how my work has progressed — from foundations to real-world AI products."
        />

        <ol className="relative ml-2 border-l border-border pl-6 sm:pl-8">
          {journey.map((step, i) => {
            const Icon = getIcon(step.icon);
            return (
              <Reveal key={step.title} delay={i * 0.04}>
                <li className="relative mb-8 last:mb-0">
                  <span className="absolute -left-[34px] flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card sm:-left-[42px]">
                    <Icon className="h-3.5 w-3.5 text-accent" aria-hidden />
                  </span>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      {step.year}
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
