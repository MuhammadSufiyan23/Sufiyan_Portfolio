"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig, socialLinks } from "@/data/navigation";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  const reduced = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 dot-pattern opacity-60" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container-wide grid items-center gap-12 pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-24">
        <div className="max-w-2xl">
          <motion.div
            {...fadeUp(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="text-display-2xl font-semibold tracking-tight text-foreground"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
              {siteConfig.name}
            </span>
            <span className="mt-2 block text-display-lg font-medium text-muted-foreground">
              {siteConfig.role}
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.18)}
            className="mt-6 max-w-xl text-base text-muted-foreground text-pretty sm:text-lg"
          >
            I build <span className="text-foreground">AI-powered applications</span>,{" "}
            <span className="text-foreground">modern web experiences</span>, and{" "}
            <span className="text-foreground">intelligent software solutions</span>{" "}
            — focused on clean architecture, real products, and continuous learning.
          </motion.p>

          <motion.div
            {...fadeUp(0.28)}
            className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3"
          >
            <Button
              size="lg"
              className="flex-1 sm:flex-initial"
              onClick={() => {
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="flex-1 sm:flex-initial"
              onClick={() => {
                document.getElementById("resume")?.scrollIntoView({ behavior: "smooth" });
              }}
              leftIcon={<FileText className="h-4 w-4 text-accent" />}
            >
              Resume
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              leftIcon={<Mail className="h-4 w-4" />}
            >
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            {...fadeUp(0.36)}
            className="mt-8 flex items-center gap-2"
            aria-label="Social links"
          >
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Find me
            </span>
            <span className="h-px flex-1 bg-border" />
            {socialLinks
              .filter((s) => ["GitHub", "LinkedIn"].includes(s.label))
              .map((s) => {
                const Icon = s.label === "GitHub" ? Github : Linkedin;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card/50 text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.97 }}
          animate={reduced ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -left-4 -top-4 hidden h-12 w-12 rounded-full border border-border bg-card/80 backdrop-blur sm:flex sm:items-center sm:justify-center">
            <Sparkles className="h-4 w-4 text-accent" />
          </div>
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
