import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    role: "Software Developer",
    company: "TechMARK Software Solution",
    period: "September 2024 – Present",
    location: "Mumbai, India",
    summary:
      "Building production web applications for clients with React.js and Next.js, turning design specifications into reusable UI components.",
    highlights: [
      "Develop and ship client web applications using React.js and Next.js.",
      "Structure frontend code into reusable components to reduce duplication across projects.",
      "Integrate REST APIs end to end and work on frontend performance.",
      "Collaborate with design and backend teams to deliver features.",
      "Built the company marketing website, covering services, industries and product showcases.",
    ],
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
  {
    role: "Software Developer Intern",
    company: "Werqlabs Pvt. Ltd.",
    period: "June 2023 – April 2024",
    location: "Navi Mumbai, India",
    summary:
      "Worked on JobXpert, a SaaS HR and applicant tracking platform, as part of a final-year capstone project.",
    highlights: [
      "Led front-end design and development of a responsive recruitment platform interface.",
      "Built workflows for job management, candidate applications and recruitment tracking.",
      "Handled API integrations between frontend, backend and third-party services.",
      "Worked across the MERN stack, from Figma interface design to implementation.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Figma"],
  },
];
