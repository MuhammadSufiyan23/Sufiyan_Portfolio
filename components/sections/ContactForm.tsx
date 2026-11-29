"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useFormState, useFormStatus } from "react-dom";
import { Copy, Check, Mail, Github, Linkedin } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { socialLinks, siteConfig } from "@/data/navigation";
import { useToast } from "@/lib/toast";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email").max(200),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters")
    .max(180),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(4000),
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

const initialState: ContactState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60"
    >
      {pending ? (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          aria-hidden
        />
      ) : (
        <Mail className="h-4 w-4" />
      )}
      {pending ? "Sending..." : "Send Message"}
    </button>
  );
}

export function ContactForm() {
  const { success: toastSuccess, error: toastError } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useFormState(submitContact, initialState);
  const [copied, setCopied] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    formState: { errors },
    reset,
    setError,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
  });

  // Bridge server-action errors back to react-hook-form for field-level display.
  useEffect(() => {
    if (state.status === "error") {
      if (state.errors) {
        for (const [key, value] of Object.entries(state.errors)) {
          if (value) {
            setError(key as keyof FormValues, { type: "server", message: value });
          }
        }
      }
      if (state.message) toastError(state.message);
    }
    if (state.status === "success" && state.message) {
      toastSuccess(state.message);
      reset();
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      toastSuccess("Email copied to clipboard");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toastError("Couldn't copy email — please copy it manually.");
    }
  };

  return (
    <Section id="contact">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something thoughtful."
          description="Have a project, opportunity, or question? Send a message and I'll get back to you."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <form
            ref={formRef}
            action={formAction}
            noValidate
            className={cn(
              "relative rounded-xl border bg-card/50 p-5 sm:p-6 transition-all duration-300",
              isSuccess ? "border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.12)]" : "border-border"
            )}
            aria-label="Contact form"
          >
            {isSuccess && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl bg-card/95 p-6 text-center backdrop-blur-sm animate-in fade-in zoom-in-95 duration-200">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold text-foreground">Message Sent Successfully!</h3>
                <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                  Thank you for reaching out. I have received your message and will get back to you shortly.
                </p>
              </div>
            )}
            {/* Honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden
              {...register("website")}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="name"
                label="Name"
                required
                error={errors.name?.message}
                input={
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    {...register("name")}
                    className={inputClass(!!errors.name)}
                  />
                }
              />
              <Field
                id="email"
                label="Email"
                required
                error={errors.email?.message}
                input={
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    {...register("email")}
                    className={inputClass(!!errors.email)}
                  />
                }
              />
            </div>

            <div className="mt-4">
              <Field
                id="subject"
                label="Subject"
                required
                error={errors.subject?.message}
                input={
                  <input
                    id="subject"
                    type="text"
                    placeholder="What's this about?"
                    aria-invalid={!!errors.subject}
                    {...register("subject")}
                    className={inputClass(!!errors.subject)}
                  />
                }
              />
            </div>

            <div className="mt-4">
              <Field
                id="message"
                label="Message"
                required
                error={errors.message?.message}
                input={
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me a bit about what you're working on..."
                    aria-invalid={!!errors.message}
                    {...register("message")}
                    className={cn(inputClass(!!errors.message), "min-h-[140px] resize-y")}
                  />
                }
              />
            </div>

            <div className="mt-5 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">
                By sending, you agree to be contacted at the email provided.
              </p>
              <SubmitButton />
            </div>
          </form>

          <aside className="space-y-4">
            <div className="rounded-xl border border-border bg-card/50 p-5">
              <h3 className="text-sm font-semibold text-foreground">Direct</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Prefer email? Reach me directly.
              </p>
              <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-border bg-background/40 px-3 py-2">
                <span className="truncate text-sm text-foreground">
                  {siteConfig.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Copy email"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card/50 p-5">
              <h3 className="text-sm font-semibold text-foreground">Online</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Find me on these platforms.
              </p>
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
                        className="flex items-center justify-between gap-3 rounded-md border border-border bg-background/40 px-3 py-2 text-sm transition hover:border-foreground/20"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5 text-accent" />
                          {s.label}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {s.username}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </Section>
  );
}

function Field({
  id,
  label,
  required,
  error,
  input,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  input: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium text-foreground"
      >
        {label}
        {required && <span className="text-rose-500"> *</span>}
      </label>
      {input}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-500">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean): string {
  return cn(
    "block w-full rounded-md border bg-background/60 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/80 transition",
    "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",
    hasError ? "border-rose-500/60" : "border-border",
  );
}
