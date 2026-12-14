"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Caveat, Cormorant_Garamond } from "next/font/google";
import { ArrowUpRight, Mail } from "lucide-react";
import { site, socials } from "@/data/site";
import { Reveal } from "./reveal";
import { ContactForm } from "./contact-form";
import { GitHubIcon, LinkedInIcon } from "./icons";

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

const links = [
  {
    label: site.email,
    href: `mailto:${site.email}`,
    icon: <Mail size={18} aria-hidden />,
    external: false,
  },
  {
    label: "LinkedIn",
    href: socials.linkedin,
    icon: <LinkedInIcon className="h-[18px] w-[18px]" />,
    external: true,
  },
  {
    label: "GitHub",
    href: socials.github,
    icon: <GitHubIcon className="h-[18px] w-[18px]" />,
    external: true,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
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
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          {/* ───────── Left: copy + links ───────── */}
          <div>
            

            <motion.h2
              variants={headV}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className={`${serif.className} mt-5 text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl`}
              style={{ color: INK }}
            >
              <Words text="Have a project or" />{" "}
              <em className="font-normal italic">
                <span className="relative inline-block">
                  <Words text="opportunity" />
                  <BrushUnderline />
                </span>
              </em>{" "}
              <Words text="in mind?" />
            </motion.h2>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#43544A] sm:text-lg">
                I&apos;m open to discussing interesting projects and
                opportunities where I can contribute, learn, and build
                meaningful digital products.
              </p>
              <p
                className={`${hand.className} mt-4 -rotate-2 text-3xl`}
                style={{ color: TERRA }}
              >
                say hello →
              </p>
            </Reveal>

            <ul className="mt-8 space-y-3">
              {links.map((l, i) => (
                <li key={l.href}>
                  <Reveal delay={0.12 + i * 0.07}>
                    <a
                      href={l.href}
                      {...(l.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group relative flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-[#1E2B22]/10 bg-white/60 px-4 backdrop-blur transition duration-300 hover:border-[#B8451F]/60 hover:bg-white/85"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E2B22] text-[#F1EFE2] transition-transform duration-300 group-hover:-rotate-6">
                          {l.icon}
                        </span>
                        <span
                          className="truncate text-[#2C3B31]"
                          style={{ color: INK }}
                        >
                          {l.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={17}
                        aria-hidden
                        className="shrink-0 text-[#5B6B60] transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B8451F]"
                      />
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          {/* ───────── Right: form ───────── */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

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
        className="pointer-events-none absolute -left-16 bottom-10 -z-10 hidden lg:block"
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
            transform="rotate(-14 120 120)"
          />
        </svg>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute right-10 top-20 -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 60 60" fill="none" className="h-14 w-14">
          <path
            d="M30 10 V50 M10 30 H50"
            stroke={TERRA_SOFT}
            strokeOpacity={0.5}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
}