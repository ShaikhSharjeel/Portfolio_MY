import type { NavItem } from "./types";

/** Central, editable site configuration. */
export const site = {
  name: "Shaikh Sharjeel",
  fullName: "Sharjeel Ahmed Shaikh",
  wordmark: "SS.",
  role: "Full Stack Developer",
  location: "Mumbai, India",
  email: "shaikhsharjeel1624@gmail.com",
  resumePath: "/resume.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Portfolio of Shaikh Sharjeel, a Full Stack Developer building modern, responsive and scalable web applications with React, Next.js and Node.js.",
  /** Shown as the availability pill in the hero. Set to "" to hide it. */
  availability: "Open to full-time opportunities",
} as const;

export const socials = {
  github: "https://github.com/ShaikhSharjeel",
  linkedin: "https://www.linkedin.com/in/shaikh-sharjeel-ahmed",
  leetcode: "https://leetcode.com/u/shaikhsharjeel1624/",
} as const;

export const nav: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
