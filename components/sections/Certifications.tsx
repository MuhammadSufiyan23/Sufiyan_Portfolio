"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Award, ExternalLink, Search, X } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Modal } from "@/components/ui/Modal";
import { certifications } from "@/data/certifications";
import { formatDate } from "@/lib/utils";
import { Reveal } from "@/components/ui/Motion";

export function Certifications() {
  const [open, setOpen] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return certifications;
    return certifications.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <Section id="certificates">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Certificates"
          title="Verified learning and credentials."
          description="A focused list of certifications. Click any certificate to preview a larger view."
        />

        <div className="mb-6 flex flex-1 items-center gap-2 rounded-md border border-border bg-card/60 px-3 py-2 focus-within:border-foreground/30 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background sm:max-w-sm">
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search certificates"
            aria-label="Search certificates"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/80 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="text-muted-foreground transition hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/30 px-6 py-12 text-center">
            <p className="text-sm text-muted-foreground">
              No certificates match your search.
            </p>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.04}>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    className="group flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card/50 text-left transition hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
                      {c.image ? (
                        <Image
                          src={c.image}
                          alt={c.name}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Award className="h-8 w-8 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-1.5 p-4">
                      <h3 className="text-sm font-semibold text-foreground">
                        {c.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {c.issuer} · {formatDate(c.date)}
                      </p>
                      {c.description && (
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                          {c.description}
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              </Reveal>
            ))}
          </ul>
        )}

        <Modal
          open={open !== null}
          onClose={() => setOpen(null)}
          size="xl"
          title={open !== null ? filtered[open]?.name : undefined}
          description={
            open !== null
              ? `${filtered[open]?.issuer} · ${formatDate(filtered[open]?.date ?? "")}`
              : undefined
          }
        >
          {open !== null && (
            <div className="p-5 sm:p-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-muted">
                {filtered[open]?.image ? (
                  <Image
                    src={filtered[open].image!}
                    alt={filtered[open]?.name ?? ""}
                    fill
                    sizes="(min-width: 1024px) 800px, 100vw"
                    className="object-contain"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Award className="h-12 w-12 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                {filtered[open]?.credentialId && (
                  <span className="rounded-md border border-border bg-card/50 px-2 py-1 text-xs text-muted-foreground">
                    ID: {filtered[open].credentialId}
                  </span>
                )}
                {filtered[open]?.verificationUrl && (
                  <a
                    href={filtered[open].verificationUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition hover:text-accent"
                  >
                    Verify
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </Section>
  );
}
