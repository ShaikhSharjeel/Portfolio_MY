"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Caveat, Cormorant_Garamond } from "next/font/google";
import { learning, skills } from "@/data/skills";
import { Reveal } from "./reveal";

/* ───────────── Fonts + palette (same as the other sections) ───────────── */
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
const SECTION = "#E4EBD7";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;
const headV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const listV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } },
};

export function SkillsSection() {
  const reduce = useReducedMotion();
  const chipV = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
  };

  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden px-5 pb-24 pt-28 sm:px-8 sm:pb-28 sm:pt-32"
      style={{ background: SECTION }}
    >
      {/* ruler along the top edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-3"
        style={{
          backgroundImage: [
            "linear-gradient(90deg, rgba(30,43,34,0.3) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(30,43,34,0.22) 1px, transparent 1px)",
          ].join(","),
          backgroundSize: "60px 12px, 12px 6px",
          backgroundRepeat: "repeat-x",
          backgroundPosition: "0 0, 0 0",
        }}
      />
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
          <Words text="The tools I" />{" "}
          <em className="font-normal italic">
            <span className="relative inline-block">
              <Words text="work with." />
              <BrushUnderline />
            </span>
          </em>
        </motion.h2>

        {/* ───────── Groups ───────── */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.07} className="h-full">
              <Panel index={i}>
                <h3
                  className={`${serif.className} pr-10 text-2xl font-medium leading-tight`}
                  style={{ color: INK }}
                >
                  {group.title}
                </h3>

                <motion.ul
                  variants={listV}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-40px" }}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {group.items.map((s) => (
                    <motion.li key={s} variants={chipV}>
                      <span className="inline-flex cursor-default items-center gap-2 rounded-full border border-[#1E2B22]/15 bg-white/60 px-3 py-1.5 text-sm text-[#2C3B31] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1E2B22] hover:text-[#F1EFE2]">
                        <span
                          aria-hidden
                          className="h-1.5 w-1.5 border"
                          style={{ borderColor: TERRA }}
                        />
                        {s}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </Panel>
            </Reveal>
          ))}
        </div>

        {/* ───────── Currently learning ───────── */}
        {learning.length > 0 ? (
          <Reveal className="mt-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <p
                className={`${hand.className} -rotate-2 text-2xl sm:text-3xl`}
                style={{ color: TERRA }}
              >
                Currently learning:
              </p>
              <ul className="flex flex-wrap gap-2">
                {learning.map((l) => (
                  <li
                    key={l}
                    className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#1E2B22]/35 bg-white/40 px-3 py-1.5 text-sm text-[#2C3B31]"
                  >
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

/* Panel that gets a design-tool selection box (dashed + 4 anchors) on hover */
function Panel({ children, index }: { children: ReactNode; index: number }) {
  const anchor = "absolute h-1.5 w-1.5 border";
  return (
    <div className="group relative h-full rounded-2xl border border-[#1E2B22]/10 bg-white/60 p-6 backdrop-blur transition-colors duration-300 hover:bg-white/85">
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
            style={{ borderColor: TERRA_SOFT, background: SECTION }}
          />
        ))}
      </span>

      <span
        aria-hidden
        className="absolute right-6 top-6 font-mono text-[11px]"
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

/* Quiet background marks in the corners */
function Marks() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-10 -z-10 hidden lg:block"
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
          <rect
            x="78"
            y="78"
            width="84"
            height="84"
            rx="18"
            stroke={INK}
            strokeOpacity={0.2}
            strokeWidth={2}
            transform="rotate(14 120 120)"
          />
        </svg>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute left-10 top-24 -z-10 hidden lg:block"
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