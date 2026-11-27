"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Abstract developer/AI visual: layered geometric panels suggesting code + neural network.
 * Pure SVG so it's crisp on every device and adds no weight.
 */
export function HeroVisual() {
  const reduced = useReducedMotion();
  const float = (delay: number) =>
    reduced
      ? {}
      : {
          animate: { y: [0, -6, 0] },
          transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay },
        };

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none"
      aria-hidden
    >
      <div className="absolute inset-0 grid-pattern rounded-3xl" />
      <div className="absolute inset-0 rounded-3xl border border-border/60 bg-gradient-to-br from-card/40 via-card/20 to-transparent backdrop-blur-sm" />

      {/* Floating code-like panel */}
      <motion.div
        {...float(0)}
        className="absolute left-4 top-6 w-44 rounded-lg border border-border bg-card/90 p-3 shadow-xl sm:left-6 sm:top-8 sm:w-56"
      >
        <div className="flex items-center gap-1.5 pb-2">
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
        <pre className="overflow-hidden text-[10px] leading-relaxed text-muted-foreground sm:text-[11px]">
          <code>
            <span className="text-accent">const</span>{" "}
            <span className="text-foreground">agent</span> ={" "}
            <span className="text-foreground">new</span>{" "}
            <span className="text-accent">RAGAgent</span>(
            {"\n"}  qdrant,{"\n"}  gemini,{"\n"}
            <span className="text-muted-foreground/70">  {"// grounded"}</span>
            {"\n"});{"\n"}
            <span className="text-accent">await</span> agent.chat(prompt);
          </code>
        </pre>
      </motion.div>

      {/* Neural network nodes */}
      <motion.div
        {...float(1.2)}
        className="absolute right-4 top-10 w-40 rounded-lg border border-border bg-card/90 p-3 shadow-xl sm:right-6 sm:w-52"
      >
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-accent/40"
              style={{ opacity: 0.4 + ((i * 13) % 60) / 100 }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground sm:text-[11px]">
          <span>embeddings</span>
          <span className="text-accent">online</span>
        </div>
      </motion.div>

      {/* Telemetry / status */}
      <motion.div
        {...float(0.6)}
        className="absolute bottom-6 left-6 right-6 rounded-lg border border-border bg-card/90 p-3 shadow-xl sm:bottom-8 sm:left-10 sm:right-10"
      >
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:text-[11px]">
          <span>Status</span>
          <span className="flex items-center gap-1.5 text-accent">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            live
          </span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 text-[10px] sm:text-[11px]">
          <div className="rounded-md border border-border/70 bg-background/40 p-2">
            <p className="text-muted-foreground">latency</p>
            <p className="text-foreground">184ms</p>
          </div>
          <div className="rounded-md border border-border/70 bg-background/40 p-2">
            <p className="text-muted-foreground">tokens</p>
            <p className="text-foreground">2.1k</p>
          </div>
          <div className="rounded-md border border-border/70 bg-background/40 p-2">
            <p className="text-muted-foreground">accuracy</p>
            <p className="text-foreground">94%</p>
          </div>
        </div>
      </motion.div>

      {/* Subtle ring */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 60%, hsl(var(--background) / 0.6) 100%)",
        }}
      />
    </div>
  );
}
