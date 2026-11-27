# Muhammad Sufiyan — AI Developer Portfolio

A production-quality personal portfolio for **Muhammad Sufiyan — AI Student & Developer**.
Built with Next.js, TypeScript, and Tailwind CSS. Designed to be modern, accessible, and
easy to maintain.

> The goal: present serious work — AI, RAG, full-stack web — in a portfolio that doesn't look
> like a student template.

---

## ✨ Features

- **Premium dark-first design** with a sophisticated light theme (and `prefers-color-scheme: dark` system detection)
- **Hero, About, Skills, Projects, Journey, Certificates, Services, GitHub, Resume, Contact** sections
- **Project filtering + search** with animated transitions and a polished empty state
- **Project case studies** at `/projects/<slug>` with overview, problem, solution, features, architecture, gallery, etc.
- **Image gallery modal** with keyboard navigation (←/→/Esc) and focus trapping
- **Contact form** with React Hook Form + Zod, server-side validation, honeypot, rate limit, and **Resend** integration
- **GitHub section** powered by the GitHub API (with a graceful fallback)
- **Theme toggle** (light / dark / system) with `prefers-reduced-motion` respect
- **SEO**: metadata, Open Graph, Twitter cards, JSON-LD (Person + WebSite), sitemap, robots
- **Accessibility**: semantic HTML, focus rings, ARIA, skip-link, alt text, focus trap in modals
- **Performance**: Next/Image, server components, code splitting, minimal client JS

---

## 🧰 Tech Stack

- **Next.js 15** (App Router, Server Components, Server Actions)
- **React 19 + TypeScript** (strict)
- **Tailwind CSS 3** with a tokenized design system in CSS variables
- **Framer Motion** for tasteful, motion-safe animations
- **Lucide React** for icons
- **next-themes** for theme management
- **React Hook Form + Zod** for form handling and validation
- **Resend** for the contact form email backend

---

## 📁 Folder Structure

```
app/
  actions/         # Server actions (contact form)
  projects/        # /projects index + /projects/[slug] case studies
  layout.tsx       # Root layout, metadata, providers
  page.tsx         # Home page (all sections)
  globals.css      # Design tokens + Tailwind layers
  sitemap.ts       # /sitemap.xml
  robots.ts        # /robots.txt
  not-found.tsx    # Custom 404

components/
  layout/          # Navbar, Footer, Logo, MobileMenu, BackToTop, ScrollProgress
  providers/       # ThemeProvider, Providers
  projects/        # ProjectCard, ProjectFilters, ProjectGallery, ProjectsSection
  sections/        # Hero, About, Skills, Journey, Certifications, Services, GitHub, Resume, ContactForm
  ui/              # Button, Modal, Section, Motion, Skeleton, ThemeToggle

data/              # Single source of truth for content (projects, skills, services, etc.)
lib/               # utils, icon registry, GitHub API, toast
public/            # Static assets (SVG placeholders, favicon, resume)
types/             # Shared TypeScript types
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# then edit .env.local

# 3. Start the dev server
npm run dev
```

The app runs at <http://localhost:3000>.

### Scripts

| Command           | What it does                       |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the dev server               |
| `npm run build`   | Production build                   |
| `npm run start`   | Start the production server        |
| `npm run lint`    | Run ESLint                         |
| `npm run typecheck` | TypeScript check (no emit)       |

---

## 🔐 Environment Variables

Copy `.env.example` to `.env.local` and fill in what you need.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site URL for SEO and OG tags |
| `NEXT_PUBLIC_GITHUB_USERNAME` | Optional | Live GitHub repos on the home page |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | LinkedIn link in nav/footer/contact |
| `NEXT_PUBLIC_EMAIL` | Optional | Email shown in the contact section |
| `GITHUB_TOKEN` | Optional | Raises GitHub API rate limit (server only) |
| `RESEND_API_KEY` | Required for email | Sends contact form submissions via Resend |
| `CONTACT_TO_EMAIL` | Required for email | Where the contact form submissions go |
| `CONTACT_FROM_EMAIL` | Optional | From address (defaults to Resend's onboarding sender) |

> Never commit `.env.local`. Only variables prefixed with `NEXT_PUBLIC_` are exposed to the client.

---

## 🧠 Customizing Content

All content is in `data/`. To add a project, append an entry to `data/projects.ts`:

```ts
{
  slug: "my-new-project",
  title: "My New Project",
  shortDescription: "One-line pitch.",
  category: "ai",
  categories: ["ai", "fullstack"],
  technologies: ["Next.js", "Python", "Qdrant"],
  date: "2026-01-01",
  thumbnail: { src: "/projects/my-new.svg", alt: "..." },
  links: [
    { label: "Live Demo", href: "https://...", type: "demo" },
    { label: "GitHub", href: "https://github.com/...", type: "github" },
    { label: "Case Study", href: "/projects/my-new-project", type: "case-study" },
  ],
  overview: "...",
  problem: "...",
  solution: "...",
  features: ["..."],
  // optional: architecture, process, challenges, results, lessons, gallery
}
```

The card, filter, search, and case study page will pick it up automatically.

Other easy edits:

- **Site name / role / email / resume URL** → `data/navigation.ts`
- **Stats** (projects built, etc.) → `data/navigation.ts` (`stats`)
- **Social links** → `data/navigation.ts` (`socialLinks`)
- **Skills** → `data/skills.ts`
- **Services** → `data/services.ts`
- **Certificates** → `data/certifications.ts`
- **Journey** → `data/journey.ts`

---

## 📧 Contact Form (Resend)

1. Create a Resend account and verify a domain (or use the test sender).
2. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and (optionally) `CONTACT_FROM_EMAIL`.
3. Deploy.

The form lives in `app/actions/contact.ts` (server action) and `components/sections/ContactForm.tsx` (client form).
Includes server-side Zod validation, a honeypot field, and a per-process rate limit.

If Resend is not configured, the form gracefully logs submissions to the server console.

---

## 🚢 Deployment on Vercel

1. Push the repo to GitHub.
2. Import the project on Vercel.
3. Add the env vars from `.env.example` in the Vercel project settings.
4. Deploy.

That's it — Vercel will detect the Next.js app, build it, and serve it.

---

## 🧪 Quality Checklist

- ✅ Strict TypeScript
- ✅ ESLint passes
- ✅ Production build succeeds
- ✅ No console errors on common flows
- ✅ Lighthouse-friendly: server components, image optimization, font preloading
- ✅ Accessible: keyboard, focus, reduced-motion, ARIA

---

## 📜 License

This project is for personal use by Muhammad Sufiyan. You are welcome to use the
architecture as inspiration for your own portfolio — please replace all content
(images, projects, certificates, links) with your own.
