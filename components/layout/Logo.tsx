import Link from "next/link";
import { siteConfig } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="#home"
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground",
        className,
      )}
      aria-label={`${siteConfig.name} — home`}
    >
      <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-foreground">
        <span className="absolute inset-0 rounded-md bg-gradient-to-br from-accent/20 to-transparent opacity-0 transition group-hover:opacity-100" />
        <span className="font-mono text-[11px] font-semibold">MS</span>
      </span>
      <span className="hidden sm:inline">{siteConfig.name}</span>
    </Link>
  );
}
