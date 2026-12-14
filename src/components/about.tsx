"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Brain, Boxes, Terminal } from "lucide-react";
import { Caveat, Cormorant_Garamond } from "next/font/google";
import { site } from "@/data/site";
import { Reveal } from "./reveal";

/* ───────────── Fonts + palette (same as hero / navbar) ───────────── */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const hand = Caveat({ subsets: ["latin"], weight: ["500"], display: "swap" });

const INK = "#1E2B22";
const TERRA = "#B8451F";
const TERRA_SOFT = "#FF6A45";
const PAPER = "#EEF1E3";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;
const headV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const highlights = [
  { icon: Briefcase, title: "Professional experience", text: "Web Developer at TechMARK Software Solution since September 2024." },
  { icon: Terminal, title: "Core stack", text: "React.js, Next.js, TypeScript, Node.js, MongoDB and MySQL." },
  { icon: Boxes, title: "Project experience", text: "E-commerce, HR-tech and ERP web applications, from UI to API." },
  { icon: Brain, title: "Problem-solving mindset", text: "Regular algorithmic practice on LeetCode alongside day-to-day product work." },
];

export function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-28"
      style={{ background: PAPER }}
    >
      {/* paper grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-25 mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />
      <Shapes />

      <div className="mx-auto w-full max-w-6xl">

        <motion.h2
          variants={headV}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className={`${serif.className} mt-5 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl`}
          style={{ color: INK }}
        >
          <Words text="Frontend craft, backed by" />{" "}
          <em className="font-normal italic">
            <span className="relative inline-block">
              <Words text="full-stack" />
              <BrushUnderline />
            </span>
          </em>{" "}
          <Words text="fundamentals." />
        </motion.h2>

        {/* ───────── Body ───────── */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-[#43544A] sm:text-lg">
              <p>
                I&apos;m a <Marker delay={0.3}>Computer Engineering graduate (2024)</Marker> who
                builds web applications <Marker delay={0.5}>end to end</Marker>. I enjoy turning
                designs into clean, responsive interfaces, connecting them to APIs, and shaping
                the backend and database work that makes a product actually function.
              </p>
              <p>
                At <Marker delay={0.6}>TechMARK Software Solution</Marker> I work with React.js
                and Next.js on client projects, and before that I worked on an HR and applicant
                tracking platform as an intern at <Marker delay={0.8}>Werqlabs</Marker>. I care
                about reusable components, readable code and interfaces that feel good to use.
              </p>

              <p
                className={`${hand.className} -rotate-2 pt-2 text-3xl`}
                style={{ color: TERRA }}
              >
                — {site.name}
              </p>
            </div>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <li key={h.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <HighlightCard index={i}>
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl text-[#F1EFE2]"
                      style={{ background: INK }}
                    >
                      <h.icon size={18} aria-hidden />
                    </span>
                    <h3
                      className={`${serif.className} mt-5 text-2xl font-medium leading-tight`}
                      style={{ color: INK }}
                    >
                      {h.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B6B60]">
                      {h.text}
                    </p>
                  </HighlightCard>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

/* Card that gets a design-tool selection box (dashed + 4 anchors) on hover */
function HighlightCard({
  children,
  index,
}: {
  children: ReactNode;
  index: number;
}) {
  const anchor = "absolute h-1.5 w-1.5 border bg-[#EEF1E3]";
  return (
    <div className="group relative h-full rounded-2xl border border-[#1E2B22]/10 bg-white/60 p-5 backdrop-blur transition-colors duration-300 hover:bg-white/85">
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-1.5 rounded-xl border border-dashed opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ borderColor: TERRA_SOFT }}
      >
        {[
          "-left-[3px] -top-[3px]",
          "-right-[3px] -top-[3px]",
          "-bottom-[3px] -left-[3px]",
          "-bottom-[3px] -right-[3px]",
        ].map((pos) => (
          <span
            key={pos}
            className={`${anchor} ${pos}`}
            style={{ borderColor: TERRA_SOFT }}
          />
        ))}
      </span>

      <span
        aria-hidden
        className="absolute right-5 top-5 font-mono text-[11px]"
        style={{ color: TERRA }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      {children}
    </div>
  );
}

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
          className="-mx-[0.04em] -mb-[0.14em] inline-block overflow-hidden px-[0.04em] pb-[0.14em] align-bottom"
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
    "absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 border bg-[#EEF1E3]";
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 -bottom-[0.16em] block h-[0.3em]"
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
          style={{ left: l, top: t, borderColor: TERRA }}
        />
      ))}
    </span>
  );
}

/* Highlighter-pen sweep behind a phrase, plays when scrolled into view */
function Marker({
  children,
  delay = 0.3,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <span className="relative inline font-medium text-[#1E2B22]">
      <motion.span
        aria-hidden
        className="absolute inset-x-0 bottom-0.5 -z-10 h-[0.6em] origin-left rounded-sm"
        style={{ background: "rgba(208,96,58,0.28)" }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay, ease: EASE }}
      />
      {children}
    </span>
  );
}

/* Floating "design-tool objects" in the background corner */
function Shapes() {
  const reduce = useReducedMotion();

  /* handles of the selected circle's bounding box */
  const handles: [number, number][] = [
    [290, 60],
    [380, 60],
    [470, 60],
    [290, 150],
    [470, 150],
    [290, 240],
    [380, 240],
    [470, 240],
  ];

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -right-10 top-6 -z-10 hidden lg:block"
    >
      <svg viewBox="0 0 520 520" fill="none" className="h-[520px] w-[520px]">
        {/* dotted orbit */}
        <circle
          cx="380"
          cy="150"
          r="150"
          stroke={INK}
          strokeOpacity={0.12}
          strokeWidth={1.5}
          strokeDasharray="2 9"
          strokeLinecap="round"
        />

        {/* selected circle + selection box + 8 anchors */}
        <motion.g
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="380" cy="150" r="90" fill={TERRA} fillOpacity={0.16} />
        </motion.g>

        {/* slowly turning rounded square */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={{ rotate: 12 }}
          animate={reduce ? undefined : { rotate: [12, 26, 12] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="190"
            y="250"
            width="120"
            height="120"
            rx="22"
            stroke={INK}
            strokeOpacity={0.22}
            strokeWidth={2}
          />
        </motion.g>

        {/* triangle */}
        <motion.path
          d="M430 450 L500 450 L465 385 Z"
          fill="#5C8A71"
          fillOpacity={0.22}
          strokeLinejoin="round"
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* plus */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={reduce ? undefined : { rotate: [0, 90, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M330 400 H370 M350 380 V420"
            stroke={TERRA}
            strokeOpacity={0.5}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </motion.g>

        {/* pen-path curve with anchors + handles */}
        {/* <g>
          <path
            d="M40 450 C100 380 180 500 240 430"
            stroke={INK}
            strokeOpacity={0.25}
            strokeWidth={2}
            strokeLinecap="round"
          />
          <path
            d="M40 450 L100 380 M240 430 L180 500"
            stroke={INK}
            strokeOpacity={0.3}
            strokeWidth={1}
          />
          {[
            [100, 380],
            [180, 500],
          ].map(([x, y]) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="3.5"
              fill={PAPER}
              stroke={INK}
              strokeOpacity={0.4}
              strokeWidth={1.2}
            />
          ))}
          {[
            [40, 450],
            [240, 430],
          ].map(([x, y]) => (
            <rect
              key={`${x}-${y}`}
              x={x - 4}
              y={y - 4}
              width="8"
              height="8"
              fill={PAPER}
              stroke={INK}
              strokeOpacity={0.45}
              strokeWidth={1.4}
            />
          ))}
        </g> */}

        {/* small dots for texture */}
        <circle cx="150" cy="200" r="6" fill={INK} fillOpacity={0.18} />
        <circle
          cx="470"
          cy="330"
          r="11"
          stroke={TERRA}
          strokeOpacity={0.4}
          strokeWidth={2}
        />
      </svg>
    </div>
  );
}