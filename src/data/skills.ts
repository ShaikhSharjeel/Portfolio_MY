import type { Capability, SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "ASP.NET Core", "Flask", "REST APIs"],
  },
  { title: "Databases", items: ["MongoDB", "MySQL", "SQL Server", "Firebase"] },
  {
    title: "Tools & Other",
    items: ["Git", "GitHub", "Docker", "JWT", "Figma", "Postman", "Vercel"],
  },
];

/** Shown as a quiet note under the skills grid. */
export const learning = ["Angular"];

export const capabilities: Capability[] = [
  { title: "Responsive UI development", text: "Interfaces that hold up from 320px phones to wide desktops.", icon: "layout" },
  { title: "API integration", text: "Connecting frontends to REST APIs and third-party services cleanly.", icon: "plug" },
  { title: "Full-stack development", text: "Frontend, backend and database work delivered as complete applications.", icon: "layers" },
  { title: "Authentication & authorization", text: "JWT-based sign-in with role-based access for admin and customer areas.", icon: "lock" },
  { title: "Database integration", text: "Working with MongoDB, MySQL and SQL Server behind real workflows.", icon: "database" },
  { title: "Performance & usability", text: "Server rendering, sensible structure and interfaces people can actually use.", icon: "gauge" },
  { title: "Clean, maintainable code", text: "Reusable components and typed code that the next developer can follow.", icon: "code" },
];
