"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Caveat, Cormorant_Garamond } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { leetcode as lc } from "@/data/leetcode";
import { socials } from "@/data/site";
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
const SECTION = "#E4EBD7";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;
const headV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

type Diff = { solved: number; total: number };
type LC = {
  solved: number;
  total: number;
  easy: Diff;
  medium: Diff;
  hard: Diff;
  submissionsPastYear: number;
  activeDays: number;
  maxStreak: number;
  badges: number;
  currentStreak?: number;
  calendar?: Record<string, number>;
  updatedAt?: string;
};

const WEEKS = 26;
const LEVELS = [
  "rgba(30,43,34,0.08)",
  "#F0B9A3",
  "#E0805C",
  "#C85A32",
  "#B8451F",
];

export function LeetCodeSection() {
  const [data, setData] = useState<LC>(lc as unknown as LC);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/leetcode", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: LC) => {
        setData(d);
        setLive(true);
      })
      .catch(() => {
        /* keep the static snapshot */
      });
    return () => ctrl.abort();
  }, []);

  const parts = [
    { label: "Easy", ...data.easy, color: "#5E8F73" },
    { label: "Medium", ...data.medium, color: "#D9A441" },
    { label: "Hard", ...data.hard, color: TERRA },
  ];
  const stats = [
    { label: "Submissions, past year", value: data.submissionsPastYear },
    { label: "Active days", value: data.activeDays },
    { label: "Max streak (days)", value: data.maxStreak },
    { label: "Badges", value: data.badges },
  ];

  const updated =
    live && data.updatedAt
      ? new Date(data.updatedAt).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : null;

  return (
    <section
      id="leetcode"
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
          <Words text="Practising on" />{" "}
          <em className="font-normal italic">
            <span className="relative inline-block">
              <Words text="LeetCode." />
              <BrushUnderline />
            </span>
          </em>
        </motion.h2>

        {/* Live / snapshot status */}
        <Reveal className="mt-5">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#43544A]">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#1E2B22]/30 bg-white/40 px-3 py-1 text-xs"
              aria-live="polite"
            >
              <span className="relative flex h-1.5 w-1.5">
                {live ? (
                  <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                ) : null}
                <span
                  className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                    live ? "bg-emerald-500" : "bg-[#1E2B22]/30"
                  }`}
                />
              </span>
              {live ? "Live · refreshed daily" : "Snapshot"}
            </span>
            <span className="text-sm">
              {live && updated
                ? `Last synced ${updated}`
                : `From my public profile, ${lc.asOf}.`}
            </span>
          </p>
        </Reveal>

        {/* ───────── Main card ───────── */}
        <Reveal className="mt-10">
          <Card>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <p className="flex items-baseline gap-2">
                <span
                  className={`${serif.className} text-6xl font-medium leading-none sm:text-7xl`}
                  style={{ color: INK }}
                >
                  <Count to={data.solved} />
                </span>
                <span className="text-[#43544A]">
                  solved of {data.total.toLocaleString("en-US")}
                </span>
              </p>
              <a
                href={socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#1E2B22] px-5 text-sm text-[#F1EFE2] transition hover:bg-[#B8451F]"
              >
                View profile
                <ArrowUpRight
                  size={15}
                  aria-hidden
                  className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                />
              </a>
            </div>

            {/* Segmented bar by solved counts */}
            <div
              className="mt-7 flex h-3 w-full overflow-hidden rounded-full bg-[#1E2B22]/10"
              role="img"
              aria-label={`Solved: ${data.easy.solved} easy, ${data.medium.solved} medium, ${data.hard.solved} hard`}
            >
              {parts.map((p, i) => (
                <motion.span
                  key={p.label}
                  style={{ background: p.color }}
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${data.total ? (p.solved / data.total) * 100 : 0}%`,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.9,
                    delay: 0.2 + i * 0.12,
                    ease: EASE,
                  }}
                />
              ))}
            </div>
            <ul className="mt-5 grid grid-cols-3 gap-3 text-sm">
              {parts.map((p) => (
                <li key={p.label}>
                  <span className="flex items-center gap-2 text-[#43544A]">
                    <span
                      aria-hidden
                      className="h-2 w-2 border"
                      style={{ borderColor: p.color, background: p.color }}
                    />
                    {p.label}
                  </span>
                  <span
                    className="mt-0.5 block font-medium"
                    style={{ color: INK }}
                  >
                    {p.solved}
                    <span className="font-normal text-[#5B6B60]">
                      {" "}
                      / {p.total}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            {/* Activity heatmap (only with live data) */}
            {live && data.calendar && data.updatedAt ? (
              <Heatmap
                calendar={data.calendar}
                endDay={Math.floor(
                  new Date(data.updatedAt).getTime() / 86400000,
                )}
              />
            ) : null}

            <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-dashed border-[#1E2B22]/20 pt-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd
                    className={`${serif.className} text-4xl font-medium leading-none`}
                    style={{ color: INK }}
                  >
                    <Count to={s.value} />
                  </dd>
                  <dt className="mt-2 text-xs text-[#5B6B60]">{s.label}</dt>
                </div>
              ))}
            </dl>

            {live && data.currentStreak ? (
              <p
                className={`${hand.className} mt-6 -rotate-1 text-2xl`}
                style={{ color: TERRA }}
              >
                {data.currentStreak}-day streak going on 🔥
              </p>
            ) : null}
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

function Heatmap({
  calendar,
  endDay,
}: {
  calendar: Record<string, number>;
  endDay: number;
}) {
  const cells = useMemo(() => {
    const total = WEEKS * 7;
    const start = endDay - total + 1;
    const pad = new Date(start * 86400000).getUTCDay();
    const out: (number | null)[] = Array(pad).fill(null);
    for (let d = start; d <= endDay; d++) {
      out.push(calendar[String(d)] ?? 0);
    }
    return out;
  }, [calendar, endDay]);

  const level = (n: number) =>
    n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4;

  return (
    <div className="mt-8">
      <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[#5B6B60]">
        Last 6 months
      </p>
      <div className="overflow-x-auto pb-1">
        <div
          className="grid w-max grid-flow-col grid-rows-7 gap-[3px]"
          role="img"
          aria-label="Submission activity for the last 26 weeks"
        >
          {cells.map((n, i) =>
            n === null ? (
              <span key={i} className="h-3 w-3" />
            ) : (
              <span
                key={i}
                title={`${n} submission${n === 1 ? "" : "s"}`}
                className="h-3 w-3 rounded-[3px]"
                style={{ background: LEVELS[level(n)] }}
              />
            ),
          )}
        </div>
      </div>
    </div>
  );
}

/* Number that counts up when it scrolls into view */
function Count({ to }: { to: number }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!seen || reduce) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 900;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, reduce]);

  const shown = reduce ? to : n;

  return (
    <motion.span
      onViewportEnter={() => setSeen(true)}
      viewport={{ once: true }}
    >
      {shown.toLocaleString("en-US")}
    </motion.span>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  const anchor = "absolute h-1.5 w-1.5 border";
  return (
    <div className="group relative rounded-3xl border border-[#1E2B22]/10 bg-white/60 p-6 backdrop-blur transition-colors duration-300 hover:bg-white/80 sm:p-8">
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-1.5 rounded-[28px] border border-dashed opacity-0 transition-opacity duration-300 group-hover:opacity-100"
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
    <div
      aria-hidden
      className="pointer-events-none absolute -right-14 top-16 -z-10 hidden lg:block"
    >
      <svg viewBox="0 0 240 240" fill="none" className="h-56 w-56">
        <rect
          x="60"
          y="60"
          width="120"
          height="120"
          rx="24"
          stroke={INK}
          strokeOpacity={0.15}
          strokeWidth={2}
          transform="rotate(12 120 120)"
        />
        <path
          d="M80 150 L110 120 L130 140 L165 100"
          stroke={TERRA}
          strokeOpacity={0.45}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}