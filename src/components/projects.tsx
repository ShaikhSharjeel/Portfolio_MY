"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Caveat, Cormorant_Garamond } from "next/font/google";
import { projects } from "@/data/projects";
import { socials } from "@/data/site";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";

/* ───────────── Fonts + palette (same as hero / about / experience) ───────────── */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const hand = Caveat({ subsets: ["latin"], weight: ["500"], display: "swap" });

const INK = "#1E2B22";
const TERRA = "#B8451F";
const SECTION = "#EEF1E3";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;
const headV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-28"
      style={{ background: SECTION }}
    >
      {/* paper grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-25 mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />
      <Marks />

      <div className="mx-auto w-full max-w-6xl">
        {/* ───────── Header ───────── */}


        <motion.h2
          variants={headV}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className={`${serif.className} mt-5 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl`}
          style={{ color: INK }}
        >
          <Words text="Selected" />{" "}
          <em className="font-normal italic">
            <span className="relative inline-block">
              <Words text="work." />
              <BrushUnderline />
            </span>
          </em>
        </motion.h2>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#43544A] sm:text-lg">
            Live client sites, full-stack builds and interface experiments. Links
            appear only where a project is actually deployed.
          </p>
        </Reveal>

        {/* ───────── Grid ───────── */}
        <div className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <Reveal className="mt-12">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${hand.className} group inline-flex items-center gap-2 text-2xl transition hover:opacity-80`}
            style={{ color: TERRA }}
          >
            More on GitHub
            <ArrowRight
              size={18}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

/* Each word slides up from behind a clipping mask (stagger comes from the h2) */
function Words({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const v = {
    hidden: { y: reduce ? 0 : "110%" },
    show: { y: 0, transition: { duration: 0.8, ease: EASE } },
  };
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span
          key={i}
          className="mx-[-0.04em] mb-[-0.14em] inline-block overflow-hidden px-[0.04em] pb-[0.14em] align-bottom"
        >
          <motion.span variants={v} className="inline-block">
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </>
  );
}

/* Pen-path underline with two anchor squares */
function BrushUnderline() {
  const reduce = useReducedMotion();
  const anchor =
    "absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 border";
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-[-0.16em] block h-[0.3em]"
    >
      <svg
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
        fill="none"
        className="h-full w-full"
      >
        <motion.path
          d="M4 12 C40 3 84 19 124 9 S184 6 196 11"
          stroke={TERRA}
          strokeWidth={3.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.8, ease: "easeInOut" }}
        />
      </svg>
      {[
        ["2%", "60%"],
        ["98%", "55%"],
      ].map(([l, t]) => (
        <span
          key={l}
          className={anchor}
          style={{
            left: l,
            top: t,
            borderColor: TERRA,
            background: SECTION,
          }}
        />
      ))}
    </span>
  );
}

/* Quiet background marks: dotted orbit + plus signs */
function Marks() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-16 -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 240 240" fill="none" className="h-60 w-60">
          <circle
            cx="120"
            cy="120"
            r="110"
            stroke={INK}
            strokeOpacity={0.12}
            strokeWidth={1.5}
            strokeDasharray="2 9"
            strokeLinecap="round"
          />
          <circle cx="120" cy="120" r="46" fill={TERRA} fillOpacity={0.1} />
        </svg>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute right-10 top-16 -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 60 60" fill="none" className="h-14 w-14">
          <path
            d="M30 10 V50 M10 30 H50"
            stroke={TERRA}
            strokeOpacity={0.45}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
}