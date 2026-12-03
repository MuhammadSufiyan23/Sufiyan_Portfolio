"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { stats } from "@/data/navigation";
import { Reveal } from "@/components/ui/Motion";
import { Terminal } from "lucide-react";

const principles = [
  {
    title: "Clean architecture",
    description:
      "Small, composable components with a clear separation of data, UI, and logic.",
  },
  {
    title: "Type-safe code",
    description:
      "Strict TypeScript so refactors stay safe and intent stays clear across the codebase.",
  },
  {
    title: "Real, working software",
    description:
      "Prefer shipping focused projects over chasing every framework — quality over noise.",
  },
  {
    title: "Continuous learning",
    description:
      "AI is moving fast. I keep building with new tools to keep my foundations sharp.",
  },
];

export function About() {
  const reduced = useReducedMotion();
  const fade = (delay = 0) =>
    reduced ? {} : {
      initial: { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.3 },
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay },
    };

  return (
    <Section id="about">
      <div className="container-wide">
        <SectionHeader
          eyebrow="About"
          title="Building intelligent software with intent."
          description="A short introduction to who I am, what I work on, and how I approach building products."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div className="space-y-5 text-base text-muted-foreground sm:text-lg">
            <motion.p {...fade(0)}>
              I&apos;m an AI student and developer focused on building
              intelligent applications, modern web experiences, and clean
              end-to-end software. My current work centers on{" "}
              <span className="text-foreground">Generative AI</span>,{" "}
              <span className="text-foreground">RAG systems</span>, and{" "}
              <span className="text-foreground">agentic workflows</span>{" "}
              — paired with strong foundations in full-stack web development.
            </motion.p>
            <motion.p {...fade(0.05)}>
              I work primarily with Python and the modern JavaScript
              ecosystem (TypeScript, React, Next.js, Tailwind). On the AI
              side, I build retrieval pipelines, integrate LLM APIs, and
              experiment with embeddings and vector databases like Qdrant.
            </motion.p>
            <motion.p {...fade(0.1)}>
              Currently exploring Physical AI, Vision-Language-Action
              systems, and more advanced agent patterns while shipping
              polished projects that look and feel like real products.
            </motion.p>
          </div>

          <div className="space-y-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <div className="rounded-lg border border-border bg-card/40 p-4 transition hover:border-foreground/15 hover:bg-card/70">
                  <h3 className="text-sm font-semibold text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {p.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="mt-6 rounded-xl border-2 border-accent/30 bg-accent/5 p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-accent/20">
                  <Terminal className="h-3 w-3 text-accent" />
                </span>
                <span className="text-sm font-semibold text-foreground">
                  AI-Native Development Workflow
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Proficient in <span className="text-foreground font-medium">Claude Code</span> for
                agentic AI-assisted development and <span className="text-foreground font-medium">Vibe Coding</span>
                — leveraging LLM-native workflows to ship production-grade software faster.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <div className="rounded-xl border border-border bg-card/40 p-4 sm:p-5">
                <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {s.label}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground/70">
                  {s.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
