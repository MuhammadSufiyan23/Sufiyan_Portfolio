import type { NavItem, SocialLink } from "@/types";

export const siteConfig = {
  name: "Muhammad Sufiyan",
  shortName: "Sufiyan",
  role: "AI Student & Developer",
  tagline: "AI-powered applications, modern web experiences, and intelligent software.",
  description:
    "Portfolio of Muhammad Sufiyan — AI Developer and Full-Stack Engineer building intelligent software, RAG systems, and modern web experiences.",
  email: "sufyanalikhansak2007@gmail.com",
  resumeUrl: "/resume.pdf",
  ogImage: "/og.png",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Certificates", href: "#certificates" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/MuhammadSufiyan23",
    icon: "Github",
    username: "@MuhammadSufiyan23",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-sufiyan23/",
    icon: "Linkedin",
    username: "Muhammad Sufiyan",
  },
  {
    label: "Email",
    href: "mailto:sufyanalikhansak2007@gmail.com",
    icon: "Mail",
    username: "sufyanalikhansak2007@gmail.com",
  },
];

export const stats = [
  { label: "Projects Built", value: "12+", note: "Shipped" },
  { label: "Technologies", value: "20+", note: "Hands-on" },
  { label: "AI Projects", value: "3", note: "Active" },
  { label: "GitHub Repos", value: "10+", note: "Public" },
];
