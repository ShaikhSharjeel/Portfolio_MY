"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";
import { experience } from "@/data/experience";
import { Reveal } from "./reveal";

/* ───────────── Fonts + palette (same as hero / about) ───────────── */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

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

export function ExperienceSection() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);

  /* the timeline line draws itself as you scroll through the list */
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-28"
      style={{ background: SECTION }}
    >
      {/* design-canvas dot grid + paper grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(rgba(30,43,34,0.13) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-25 mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />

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
          <Words text="Where I've been" />{" "}
          <em className="font-normal italic">
            <span className="relative inline-block">
              <Words text="building." />
              <BrushUnderline />
            </span>
          </em>
        </motion.h2>

        {/* ───────── Timeline ───────── */}
        <ol ref={listRef} className="relative ml-2 mt-14 sm:ml-4">
          {/* track + progress line */}
          <span
            aria-hidden
            className="absolute bottom-2 left-0 top-2 w-px bg-[#1E2B22]/15"
          />
          <motion.span
            aria-hidden
            className="absolute bottom-2 left-0 top-2 w-px origin-top"
            style={{ background: TERRA, scaleY: reduce ? 1 : progress }}
          />

          {experience.map((job, i) => {
            const isCurrent = /present|current|now/i.test(job.period);
            return (
              <li
                key={job.company}
                className="relative pb-12 pl-8 last:pb-0 sm:pl-12"
              >
                {/* anchor square on the line */}
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-3 h-2.5 w-2.5 border-2"
                  style={{
                    borderColor: TERRA,
                    background: isCurrent ? TERRA : SECTION,
                  }}
                />

                <Reveal delay={i * 0.1}>
                  <Card>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                      <h3
                        className={`${serif.className} text-2xl font-medium leading-tight sm:text-3xl`}
                        style={{ color: INK }}
                      >
                        {job.role}
                      </h3>
                      <p className="flex items-center gap-2 font-mono text-xs sm:text-sm" style={{ color: TERRA }}>
                        {isCurrent ? (
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[#33463A]"
                          > 
                          </span>
                        ) : null}
                        {job.period}
                      </p>
                    </div>

                    <p className="mt-1.5 text-[#5B6B60]">
                      {job.company} · {job.location}
                    </p>

                    <p className="mt-4 leading-relaxed text-[#2C3B31]">
                      {job.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#43544A] sm:text-base">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 border"
                            style={{ borderColor: TERRA }}
                          />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <ul
                      className="mt-6 flex flex-wrap gap-2"
                      aria-label="Technologies used"
                    >
                      {job.tech.map((t) => (
                        <li
                          key={t}
                          className="inline-flex items-center rounded-full border border-[#1E2B22]/15 bg-white/50 px-3 py-1 font-mono text-xs text-[#4F6055]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

/* Card that gets a design-tool selection box (dashed + 4 anchors) on hover */
function Card({ children }: { children: ReactNode }) {
  const anchor = "absolute h-1.5 w-1.5 border";
  return (
    <div className="group relative rounded-2xl border border-[#1E2B22]/10 bg-white/60 p-6 backdrop-blur transition-colors duration-300 hover:bg-white/85 sm:p-8">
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
    "absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 border";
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