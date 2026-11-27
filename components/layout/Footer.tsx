"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { navItems, socialLinks, siteConfig } from "@/data/navigation";

export function Footer() {
  const handleTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNav = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="relative border-t border-border bg-card/40">
      <div className="container-wide py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 max-w-sm text-xs text-muted-foreground">
              Designed &amp; built with Next.js, TypeScript, and Tailwind CSS.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2">
              {navItems.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.href)}
                    className="text-sm text-foreground/80 transition hover:text-foreground"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Connect
            </h3>
            <ul className="mt-4 space-y-2">
              {socialLinks.map((s) => {
                const Icon =
                  s.icon === "Github" ? Github : s.icon === "Linkedin" ? Linkedin : Mail;
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noreferrer noopener" : undefined}
                      className="inline-flex items-center gap-2 text-sm text-foreground/80 transition hover:text-foreground"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden />
                      {s.username ?? s.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={handleTop}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card/50 px-3 py-1.5 text-xs text-muted-foreground transition hover:text-foreground"
            aria-label="Back to top"
          >
            <ArrowUp className="h-3.5 w-3.5" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
