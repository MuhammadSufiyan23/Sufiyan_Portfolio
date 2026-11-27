"use server";

import { z } from "zod";
import { Resend } from "resend";
import { headers } from "next/headers";

const contactSchema = z.object({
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
    .max(4000, "Message is too long"),
  // Honeypot — must be empty
  website: z.string().max(0).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export interface ContactState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof ContactFormValues, string>>;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 3;
const ipBuckets = new Map<string, number[]>();

function getClientIp(): string {
  // Vercel/Next populates x-forwarded-for; fall back to "shared" only
  // if headers are unavailable (e.g. local dev without a proxy).
  try {
    const h = headers();
    const forwarded = h.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0].trim();
    const realIp = h.get("x-real-ip");
    if (realIp) return realIp.trim();
  } catch {
    // headers() throws outside a request context — safe to ignore
  }
  return "shared";
}

function rateLimited(): boolean {
  const ip = getClientIp();
  const now = Date.now();
  const arr = (ipBuckets.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (arr.length >= RATE_MAX) {
    ipBuckets.set(ip, arr);
    return true;
  }
  arr.push(now);
  ipBuckets.set(ip, arr);
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  if (rateLimited()) {
    return {
      status: "error",
      message: "You're sending too quickly. Please wait a minute and try again.",
    };
  }

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactFormValues;
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      errors,
    };
  }

  // Honeypot — silently succeed to avoid tipping off bots.
  if (parsed.data.website) {
    return { status: "success", message: "Thanks — your message has been sent." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    // Dev fallback: log to the server console.
    // eslint-disable-next-line no-console
    console.log("[contact] (no email service configured)", {
      from: parsed.data.email,
      name: parsed.data.name,
      subject: parsed.data.subject,
      body: parsed.data.message,
    });
    return {
      status: "error",
      message:
        "Email service is not configured. Please contact me directly at sufyanalikhansak2007@gmail.com",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const safeName = escapeHtml(parsed.data.name);
    const safeEmail = escapeHtml(parsed.data.email);
    const safeSubject = escapeHtml(parsed.data.subject);
    const safeBody = escapeHtml(parsed.data.message).replace(/\n/g, "<br/>");

    const result = await resend.emails.send({
      from,
      to,
      replyTo: parsed.data.email,
      subject: `[Portfolio] ${parsed.data.subject}`,
      html: `
        <div style="font-family: -apple-system, system-ui, sans-serif; line-height: 1.6;">
          <h2 style="margin:0 0 12px 0;">New portfolio message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0;" />
          <p style="white-space:pre-wrap;">${safeBody}</p>
        </div>
      `,
    });

    // Debug: log Resend response
    console.log("[contact] Resend response:", result);

    return {
      status: "success",
      message: "Thanks — your message has been sent. I'll get back to you soon.",
    };
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("[contact] Resend error", err);
    return {
      status: "error",
      message:
        "Something went wrong while sending your message. Please try again or email me directly.",
    };
  }
}
