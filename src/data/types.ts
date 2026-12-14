export type NavItem = { label: string; href: string };

export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "repo";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  featured?: boolean;
  /** Path under /public, e.g. "/projects/jobxpert.png". Leave undefined to show a generated cover. */
  image?: string;
  /** Only add links that really exist. Empty array = no buttons shown. */
  links: ProjectLink[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export type SkillGroup = { title: string; items: string[] };

export type Capability = { title: string; text: string; icon: string };
