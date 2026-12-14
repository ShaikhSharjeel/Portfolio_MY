"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Caveat, Cormorant_Garamond } from "next/font/google";
import {
  Code2,
  Database,
  Gauge,
  Layers,
  LayoutTemplate,
  Lock,
  Plug,
  type LucideIcon,
} from "lucide-react";
import { capabilities } from "@/data/skills";
import { Reveal } from "./reveal";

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
const SECTION = "#EEF1E3";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;
const headV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const icons: Record<string, LucideIcon> = {
  layout: LayoutTemplate,
  plug: Plug,
  layers: Layers,
  lock: Lock,
  database: Database,
  gauge: Gauge,
  code: Code2,
};

export function WhatIBring() {
  return (
    <section
      id="bring"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-28"
      style={{ background: SECTION }}
    >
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
          <Words text="What you get when" />{" "}
          <em className="font-normal italic">
            <span className="relative inline-block">
              <Words text="we work together." />
            </span>
          </em>
        </motion.h2>

        {/* ───────── Cards ───────── */}
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => {
            const Icon = icons[c.icon] ?? Code2;
            return (
              <li
                key={c.title}
                className={i === 0 ? "lg:col-span-2" : undefined}
              >
                <Reveal delay={(i % 3) * 0.07} className="h-full">
                  <Card index={i}>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E2B22] text-[#F1EFE2] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon size={20} aria-hidden />
                    </span>
                    <h3
                      className={`${serif.className} mt-5 text-2xl font-medium leading-tight`}
                      style={{ color: INK }}
                    >
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#43544A]">
                      {c.text}
                    </p>
                  </Card>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-10">
          <p
            className={`${hand.className} -rotate-1 text-2xl sm:text-3xl`}
            style={{ color: TERRA }}
          >
            Let&apos;s build something good →
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

function Card({ children, index }: { children: ReactNode; index: number }) {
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
          style={{ left: l, top: t, borderColor: TERRA, background: SECTION }}
        />
      ))}
    </span>
  );
}

function Marks() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-20 -z-10 hidden lg:block"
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
          <path
            d="M70 150 C70 100 170 100 170 150"
            stroke={TERRA}
            strokeOpacity={0.4}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-16 right-10 -z-10 hidden lg:block"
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