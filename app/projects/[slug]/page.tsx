import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Github,
  ExternalLink,
  Lightbulb,
  AlertCircle,
  ListChecks,
  Wrench,
  Workflow,
  BookOpen,
  Trophy,
} from "lucide-react";
import { getAllProjectSlugs, getProjectBySlug, projects } from "@/data/projects";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { formatDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  const url = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.shortDescription,
      url,
    },
  };
}

export default async function ProjectCaseStudy({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const demo = project.links.find((l) => l.type === "demo");
  const github = project.links.find((l) => l.type === "github");
  const docs = project.links.find((l) => l.type === "docs");

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <article className="pt-24 sm:pt-28">
      {/* Hero */}
      <header className="container-wide pb-10 sm:pb-14">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All projects
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {project.category} · {formatDate(project.date)}
            </p>
            <h1 className="mt-2 text-display-xl font-semibold tracking-tight text-foreground text-balance">
              {project.title}
            </h1>
            <p className="mt-4 max-w-xl text-base text-muted-foreground text-pretty sm:text-lg">
              {project.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {demo && (
                <a
                  href={demo.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                >
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              )}
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition hover:bg-secondary"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
              )}
              {docs && (
                <a
                  href={docs.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition hover:bg-secondary"
                >
                  <BookOpen className="h-4 w-4" /> Docs
                </a>
              )}
            </div>

            <ul className="mt-6 flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-border bg-card/60 px-2.5 py-1 text-[11px] text-foreground/85"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border bg-muted">
            <div className="relative aspect-[16/10]">
              <Image
                src={project.thumbnail.src}
                alt={project.thumbnail.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="container-wide grid gap-10 pb-16 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Sections
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            {[
              "Overview",
              "Problem",
              "Solution",
              "Features",
              ...(project.architecture ? ["Architecture"] : []),
              ...(project.process ? ["Development Process"] : []),
              ...(project.challenges ? ["Challenges"] : []),
              ...(project.results ? ["Results"] : []),
              ...(project.lessons ? ["Lessons Learned"] : []),
              ...(project.gallery && project.gallery.length > 0 ? ["Gallery"] : []),
            ].map((s) => (
              <li key={s}>
                <a
                  href={`#${s.toLowerCase().replace(/\s+/g, "-")}`}
                  className="transition hover:text-foreground"
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="space-y-12">
          <Block id="overview" icon={ListChecks} title="Overview">
            <p className="text-pretty text-muted-foreground">
              {project.overview}
            </p>
          </Block>

          <Block id="problem" icon={AlertCircle} title="Problem">
            <p className="text-pretty text-muted-foreground">
              {project.problem}
            </p>
          </Block>

          <Block id="solution" icon={CheckCircle2} title="Solution">
            <p className="text-pretty text-muted-foreground">
              {project.solution}
            </p>
          </Block>

          <Block id="features" icon={ListChecks} title="Features">
            <ul className="space-y-2">
              {project.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-sm text-foreground/85"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span className="text-pretty">{f}</span>
                </li>
              ))}
            </ul>
          </Block>

          {project.architecture && (
            <Block id="architecture" icon={Workflow} title="Architecture">
              <pre className="overflow-x-auto rounded-md border border-border bg-background/60 p-4 text-xs leading-relaxed text-foreground/90 sm:text-sm">
                <code>{project.architecture}</code>
              </pre>
            </Block>
          )}

          {project.process && (
            <Block id="development-process" icon={Wrench} title="Development Process">
              <p className="text-pretty text-muted-foreground">
                {project.process}
              </p>
            </Block>
          )}

          {project.challenges && (
            <Block id="challenges" icon={AlertCircle} title="Challenges">
              <p className="text-pretty text-muted-foreground">
                {project.challenges}
              </p>
            </Block>
          )}

          {project.results && (
            <Block id="results" icon={Trophy} title="Results">
              <p className="text-pretty text-muted-foreground">
                {project.results}
              </p>
            </Block>
          )}

          {project.lessons && (
            <Block id="lessons-learned" icon={Lightbulb} title="Lessons Learned">
              <p className="text-pretty text-muted-foreground">
                {project.lessons}
              </p>
            </Block>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <Block id="gallery" icon={BookOpen} title="Gallery">
              <ProjectGallery images={project.gallery} />
            </Block>
          )}
        </div>
      </div>

      {/* Other projects */}
      {others.length > 0 && (
        <section className="border-t border-border/60 bg-card/30 py-14">
          <div className="container-wide">
            <div className="mb-6 flex items-end justify-between">
              <h2 className="text-display-md font-semibold tracking-tight text-foreground">
                More projects
              </h2>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
              >
                View all <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

function Block({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h3 className="flex items-center gap-2 text-base font-semibold text-foreground sm:text-lg">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card/60 text-accent">
          <Icon className="h-3.5 w-3.5" />
        </span>
        {title}
      </h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}
