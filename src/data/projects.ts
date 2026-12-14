import type { Project } from "./types";

/**
 * Edit this file to update the projects section.
 * - `image`: drop a screenshot into /public/projects and set e.g. "/projects/jobxpert.png".
 * - `links`: only list URLs that really exist; cards with no links simply hide the buttons.
 */
export const projects: Project[] = [
  {
    slug: "white-label-ecommerce",
    title: "Multi-Client White-Label E-Commerce",
    tagline: "One modular codebase, many storefronts",
    description:
      "A reusable e-commerce platform serving multiple business clients from a shared codebase. Customer storefront with search, filters, cart, wishlist and checkout, plus JWT-secured customer and admin portals for products, inventory and orders. Configuration-driven branding allows quick customisation per client.",
    tech: ["Next.js", "React.js", "ASP.NET Core", "SQL Server", "Tailwind CSS", "JWT"],
    featured: true,
    links: [
      { label: "Feroz Store", href: "https://ferozstores.in", kind: "live" },
      { label: "Famous Corner", href: "https://famouscorner.co.in", kind: "live" },
    ],
  },
  {
    slug: "bitbuy",
    title: "BitBuy",
    tagline: "Full-stack e-commerce platform",
    description:
      "Product catalogue, details, cart, wishlist, authentication, protected routes and checkout, backed by a Flask REST API and MySQL.",
    tech: ["Next.js", "React.js", "Tailwind CSS", "Flask", "MySQL"],
    links: [{ label: "Live Demo", href: "https://bitbuy-umber.vercel.app", kind: "live" }],
  },
  {
    slug: "jobxpert",
    title: "JobXpert",
    tagline: "HR & Applicant Tracking SaaS",
    description:
      "Responsive HR and recruitment platform with job management, candidate applications and recruitment tracking, built on the MERN stack from Figma designs.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Figma"],
    links: [],
  },
  {
    slug: "car-rental",
    title: "Car Rental System",
    tagline: "Booking platform with admin dashboard",
    description:
      "Customer registration, car discovery and date-based booking with backend validation to prevent conflicting reservations, plus separate customer and admin dashboards.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    links: [],
  },
  {
    slug: "companion-erp",
    title: "Companion School ERP",
    tagline: "Marketing site for a School Management ERP",
    description:
      "Server-rendered marketing website presenting modules, features, pricing, FAQs and a demo-booking flow, with mobile-first layouts and SEO-focused metadata.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "SSR"],
    links: [],
  },
  {
    slug: "techmark-website",
    title: "TechMARK Company Website",
    tagline: "Production company website",
    description:
      "Responsive website showcasing software services, industries and products, built end to end from UI implementation to deployment.",
    tech: ["Next.js", "React.js", "Tailwind CSS"],
    links: [{ label: "Visit Site", href: "https://techmaark.com", kind: "live" }],
  },
  {
    slug: "textile-ecommerce",
    title: "Textile E-commerce",
    tagline: "Storefront for textile products",
    description: "An e-commerce experience for textile products. Edit this description to match your build.",
    tech: ["React.js", "Tailwind CSS"],
    links: [],
  },
  {
    slug: "airbnb-clone",
    title: "Airbnb Clone",
    tagline: "Accommodation listings UI",
    description: "A responsive accommodation-listing interface built with React and Tailwind CSS.",
    tech: ["React.js", "Tailwind CSS"],
    links: [],
  },
];
