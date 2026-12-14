// "use client";

// import type { CSSProperties } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
// import { Caveat, Cormorant_Garamond } from "next/font/google";
// import { site, socials } from "@/data/site";
// import { GitHubIcon, LinkedInIcon } from "./icons";

// /* ───────────── Fonts (served by next/font, no extra setup) ───────────── */
// const serif = Cormorant_Garamond({
//   subsets: ["latin"],
//   weight: ["400", "500"],
//   style: ["normal", "italic"],
//   display: "swap",
// });
// const hand = Caveat({ subsets: ["latin"], weight: ["500"], display: "swap" });

// /* ───────────── Palette (hero is always light) ───────────── */
// const INK = "#1E2B22";
// const TERRA = "#B8451F";

// const GRAIN =
//   "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

// const EASE = [0.21, 0.47, 0.32, 0.98] as const;
// const container = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
// };
// const item = {
//   hidden: { opacity: 0, y: 22 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
// };

// /* --w  : width of the hair artwork
//    --wh : height of the water, measured from the bottom of the hero
//    --bw : width of the sailboat
//    Water, artwork and boat all use these, so the horizon always lines up. */
// const vars = {
//   "--w": "clamp(760px, 100vw, 1600px)",
//   "--wh": "clamp(180px, 28svh, 340px)",
//   "--bw": "clamp(84px, 8vw, 140px)",
// } as CSSProperties;

// export function Hero() {
//   return (
//     <section
//       id="home"
//       className="relative isolate flex min-h-svh flex-col overflow-hidden md:h-svh md:min-h-[600px]"
//       style={{
//         ...vars,
//         background:
//           "linear-gradient(180deg,#DFE8D3 0%,#CFDCC2 55%,#C4D3B7 100%)",
//       }}
//     >
//       {/* water */}
//       <div
//         aria-hidden
//         className="absolute inset-x-0 bottom-0 z-0"
//         style={{
//           height: "var(--wh)",
//           background:
//             "linear-gradient(180deg,#78A387 0%,#5C8A71 45%,#46725C 100%)",
//         }}
//       >
//         <div className="absolute inset-x-0 top-0 h-px bg-white/40" />
//       </div>

//       {/* hair strokes + drips on the horizon */}
//       <Art />

//       {/* sailboat moving along the horizon */}
//       <Boat />

//       {/* paper grain over sky + art (below the text) */}
//       <div
//         aria-hidden
//         className="pointer-events-none absolute inset-0 z-[1] opacity-30 mix-blend-multiply"
//         style={{ backgroundImage: GRAIN }}
//       />

//       {/* ───────── Text ───────── */}
//       <motion.div
//         variants={container}
//         initial="hidden"
//         animate="show"
//         className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 pt-28 pb-[calc(var(--wh)+3rem)] text-center md:pt-[clamp(5.5rem,11svh,7.5rem)] md:pb-0"
//       >
//         <motion.p
//           variants={item}
//           className="text-[10px] uppercase tracking-[0.28em] text-[#4F6055] sm:text-[11px]"
//         >
//           Portfolio · Full Stack Developer
//         </motion.p>

//         <motion.h1
//           variants={item}
//           className={`${serif.className} mt-4 font-medium leading-[1.04] tracking-tight`}
//           style={{
//             color: INK,
//             fontSize: "clamp(2.5rem, min(8.5svh, 9vw), 4.5rem)",
//           }}
//         >
//           Digital experiences
//           <br />
//           <em className="font-normal italic">that make an impact.</em>
//         </motion.h1>

//         <motion.p
//           variants={item}
//           className="mt-4 max-w-md text-sm leading-relaxed text-[#43544A] sm:text-[15px] md:max-w-xl"
//         >
//           I&apos;m {site.name}, a Full Stack Developer who builds modern,
//           responsive, and scalable web applications with React, Next.js, and
//           Node.js.
//         </motion.p>

//         {/* "subscribe" pill → work + contact */}
//         <motion.div
//           variants={item}
//           className="mt-6 flex w-full max-w-md items-center gap-1 rounded-full bg-white/70 p-1.5 shadow-[0_8px_30px_rgba(30,43,34,0.14)] backdrop-blur"
//         >
//           <a
//             href="#projects"
//             className="flex min-h-11 flex-1 items-center gap-1.5 truncate px-4 text-left text-sm text-[#5B6B60] transition hover:text-[#1E2B22]"
//           >
//             View my work
//             <ArrowUpRight size={15} aria-hidden />
//           </a>
//           <a
//             href="#contact"
//             className="inline-flex min-h-11 items-center rounded-full px-5 text-xs font-medium text-[#F1EFE2] transition hover:opacity-85"
//             style={{ background: INK }}
//           >
//             Get in Touch
//           </a>
//         </motion.div>

//         {/* handwritten note → resume */}
//         <motion.a
//           variants={item}
//           href={site.resumePath}
//           download
//           className={`${hand.className} mt-3 inline-flex -rotate-2 items-center gap-1.5 rounded-full border border-[#1E2B22]/15 bg-[#E6E2CE]/90 px-4 py-1 text-lg text-[#33463A] shadow-sm transition hover:rotate-0`}
//         >
//           <Download size={14} aria-hidden /> Download my resume, it&apos;s free
//         </motion.a>
//       </motion.div>

//       {/* ───────── Corners ───────── */}
//       <div className="absolute bottom-6 left-5 z-20 flex items-center gap-2 sm:left-8">
//         <a
//           href={socials.github}
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="GitHub profile"
//           className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-[#1E2B22] backdrop-blur transition hover:bg-white"
//         >
//           <GitHubIcon className="h-5 w-5" />
//         </a>
//         <a
//           href={socials.linkedin}
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="LinkedIn profile"
//           className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-[#1E2B22] backdrop-blur transition hover:bg-white"
//         >
//           <LinkedInIcon className="h-5 w-5" />
//         </a>
//         <span className="ml-1 hidden text-sm text-white/90 sm:inline">
//           {site.location}
//         </span>
//       </div>

//       <a
//         href="#about"
//         aria-label="Scroll to about section"
//         className="absolute bottom-6 right-8 z-20 hidden flex-col items-center gap-2 text-xs text-white/90 transition hover:text-white md:flex"
//       >
//         Scroll
//         <motion.span
//           animate={{ y: [0, 6, 0] }}
//           transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//         >
//           <ArrowDown size={16} aria-hidden />
//         </motion.span>
//       </a>
//     </section>
//   );
// }

// /* ───────────────────────── Sailboat ─────────────────────────
//    Drawn in a 120 x 90 box. The waterline is at y = 62, so the hull sits
//    half in the water, with a faded reflection and ripples below it.
//    The svg is placed so that the waterline lands exactly on the horizon. */

// function Boat() {
//   const reduce = useReducedMotion();

//   return (
//     <motion.div
//       aria-hidden
//       className="pointer-events-none absolute z-0"
//       style={{
//         width: "var(--bw)",
//         /* svg height = 0.75 * bw; waterline is 28/90 of it above the bottom */
//         bottom: "calc(var(--wh) - var(--bw) * 0.2333)",
//         left: reduce ? "58%" : 0,
//       }}
//       initial={reduce ? false : { x: "18vw" }}
//       animate={
//         reduce ? undefined : { x: ["18vw", "110vw", "-20vw", "18vw"] }
//       }
//       transition={{
//         duration: 52,
//         /* 92vw visible trip, instant jump while off-screen, then 38vw back to the start */
//         times: [0, 0.7077, 0.7078, 1],
//         ease: "linear",
//         repeat: Infinity,
//       }}
//     >
//       <motion.svg
//         viewBox="0 0 120 90"
//         fill="none"
//         className="block h-auto w-full"
//         style={{ transformOrigin: "50% 69%" }}
//         animate={
//           reduce
//             ? undefined
//             : { y: [0, -2, 0, 1.5, 0], rotate: [0, 1.4, 0, -1.4, 0] }
//         }
//         transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
//       >
//         <defs>
//           <linearGradient id="boat-fade" x1="0" y1="0" x2="0" y2="1">
//             <stop offset="0" stopColor="#fff" />
//             <stop offset="1" stopColor="#000" />
//           </linearGradient>
//           <mask
//             id="boat-mask"
//             maskUnits="userSpaceOnUse"
//             x="0"
//             y="62"
//             width="120"
//             height="28"
//           >
//             <rect x="0" y="62" width="120" height="28" fill="url(#boat-fade)" />
//           </mask>

//           <g id="boat-art">
//             {/* main sail (behind the mast) */}
//             <path d="M52 10 C41 26 29 40 22 52 L52 52 Z" fill="#F4F2E6" />
//             <path
//               d="M52 10 C46 24 38 38 30 52 L22 52 C29 40 41 26 52 10 Z"
//               fill="#DDD8C3"
//             />
//             {/* jib (in front of the mast) */}
//             <path d="M62 16 C78 30 92 42 100 52 L62 52 Z" fill={TERRA} />
//             {/* mast + flag */}
//             <rect x="56" y="6" width="2.2" height="50" rx="1" fill={INK} />
//             <path d="M58 6 L47 9 L58 12 Z" fill={TERRA} />
//             {/* hull */}
//             <path
//               d="M12 56 L108 56 C103 65 94 68 86 68 L34 68 C24 68 16 64 12 56 Z"
//               fill={INK}
//             />
//             <path
//               d="M14 59.5 L106 59.5"
//               stroke={TERRA}
//               strokeWidth="1.6"
//               strokeLinecap="round"
//             />
//           </g>
//         </defs>

//         {/* reflection (mirrored around the waterline, fading out) */}
//         <g mask="url(#boat-mask)">
//           <g transform="translate(0 124) scale(1 -1)" opacity="0.28">
//             <use href="#boat-art" />
//           </g>
//         </g>

//         {/* the boat */}
//         <use href="#boat-art" />

//         {/* ripples + wake */}
//         {[
//           "M0 69 H30",
//           "M6 74 H36",
//           "M44 72 H82",
//           "M16 79 H44",
//           "M70 77 H104",
//         ].map((d, i) => (
//           <motion.path
//             key={d}
//             d={d}
//             stroke="#fff"
//             strokeWidth={1.2}
//             strokeLinecap="round"
//             initial={{ opacity: 0.15 }}
//             animate={reduce ? undefined : { opacity: [0.15, 0.55, 0.15] }}
//             transition={{
//               duration: 2.4,
//               repeat: Infinity,
//               delay: i * 0.45,
//               ease: "easeInOut",
//             }}
//           />
//         ))}
//       </motion.svg>
//     </motion.div>
//   );
// }

// /* ───────────────────────── Artwork ─────────────────────────
//    Drawn in a 1200 x 200 box (y 130 → 330 of the original artwork).
//    The horizon sits at 40% of the box height. */

// const HAIR: { d: string; w: number; c: string; o: number }[] = [
//   { d: "M30 214 C170 168 330 250 520 206 S860 170 1000 212 S1130 196 1175 214", w: 7, c: "#B8451F", o: 0.9 },
//   { d: "M60 226 C210 190 360 262 560 222 S880 196 1030 230 S1120 214 1160 228", w: 5, c: "#8E2F16", o: 0.85 },
//   { d: "M110 198 C250 160 410 228 600 190 S900 160 1060 196", w: 9, c: "#D0603A", o: 0.8 },
//   { d: "M180 238 C300 214 440 270 620 236 S880 214 980 242", w: 6, c: "#B8451F", o: 0.8 },
//   { d: "M260 186 C380 152 520 206 640 180 S850 150 940 184", w: 11, c: "#C9532A", o: 0.85 },
//   { d: "M20 222 C120 204 190 240 300 226", w: 3, c: "#8E2F16", o: 0.7 },
//   { d: "M900 230 C990 210 1080 246 1185 224", w: 3, c: "#8E2F16", o: 0.7 },
//   { d: "M300 208 C420 190 520 226 640 208 S820 192 900 210", w: 14, c: "#A93B1A", o: 0.75 },
// ];

// /* x, y-start, y-end: drips running down into the water */
// const DRIPS: [number, number, number][] = [
//   [340, 236, 282],
//   [470, 246, 300],
//   [560, 258, 290],
//   [620, 262, 312],
//   [760, 248, 296],
//   [880, 236, 276],
// ];

// function Art() {
//   const reduce = useReducedMotion();
//   const from = (v: object) => (reduce ? false : v);

//   return (
//     <svg
//       viewBox="0 130 1200 200"
//       fill="none"
//       role="img"
//       aria-label="Illustration: red brush strokes crossing the horizon"
//       className="absolute left-1/2 z-0 -translate-x-1/2"
//       style={{
//         width: "var(--w)",
//         height: "calc(var(--w) / 6)",
//         /* horizon (40% down the svg) lands exactly on the top of the water */
//         bottom: "calc(var(--wh) - var(--w) * 0.1)",
//       }}
//     >
//       <defs>
//         {/* rough, hand-painted edges */}
//         <filter id="s-rough" x="-10%" y="-20%" width="120%" height="140%">
//           <feTurbulence
//             type="fractalNoise"
//             baseFrequency="0.035"
//             numOctaves="3"
//             seed="4"
//             result="n"
//           />
//           <feDisplacementMap in="SourceGraphic" in2="n" scale="9" />
//         </filter>
//       </defs>

      
//       {/* drips into the water */}
//       {DRIPS.map(([x, y0, y1], i) => (
//         <motion.path
//           key={x}
//           d={`M${x} ${y0} L${x} ${y1}`}
//           stroke={TERRA}
//           strokeWidth={2.5}
//           strokeLinecap="round"
//           initial={from({ pathLength: 0, opacity: 0 })}
//           animate={{ pathLength: 1, opacity: 0.65 }}
//           transition={{ duration: 0.9, delay: 1.5 + i * 0.15, ease: "easeIn" }}
//         />
//       ))}
//     </svg>
//   );
// }


"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { Caveat, Cormorant_Garamond } from "next/font/google";
import { site, socials } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

/* ───────────── Fonts (served by next/font, no extra setup) ───────────── */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const hand = Caveat({ subsets: ["latin"], weight: ["500"], display: "swap" });

/* ───────────── Palette (hero is always light) ───────────── */
const INK = "#1E2B22";
const TERRA = "#B8451F";

/* the S logo path (same as navbar) */
const S_PATH =
  "M68 26 C68 12 28 12 28 32 C28 52 68 44 68 64 C68 84 28 84 28 70";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
/* headline: its own stagger, one step per word */
const headV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

/* --w  : width of the hair artwork
   --wh : height of the water, measured from the bottom of the hero
   --bw : width of the sailboat
   Water, artwork and boat all use these, so the horizon always lines up. */
const vars = {
  "--w": "clamp(760px, 100vw, 1600px)",
  "--wh": "clamp(180px, 28svh, 340px)",
  "--bw": "clamp(84px, 8vw, 140px)",
} as CSSProperties;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh flex-col overflow-hidden md:h-svh md:min-h-[600px]"
      style={{
        ...vars,
        background:
          "linear-gradient(180deg,#DFE8D3 0%,#CFDCC2 55%,#C4D3B7 100%)",
      }}
    >
      {/* water */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-0"
        style={{
          height: "var(--wh)",
          background:
            "linear-gradient(180deg,#78A387 0%,#5C8A71 45%,#46725C 100%)",
        }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-white/40" />
      </div>

      {/* hair strokes + drips on the horizon */}
      <Art />

      {/* sailboat moving along the horizon */}
      <Boat />

      {/* paper grain over sky + art (below the text) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-30 mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />

      {/* ───────── Text ───────── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 pt-28 pb-[calc(var(--wh)+3rem)] text-center md:pt-[clamp(5.5rem,11svh,7.5rem)] md:pb-0"
      >
        {/* rotating role chip */}
        {/* <motion.div variants={item}>
          <RoleChip />
        </motion.div> */}

        {/* headline: words rise from behind a mask, "impact." gets a pen-path underline */}
        <motion.h1
          variants={headV}
          className={`${serif.className} mt-4 font-medium leading-[1.04] tracking-tight`}
          style={{
            color: INK,
            fontSize: "clamp(2.5rem, min(8.5svh, 9vw), 4.5rem)",
          }}
        >
          <Words text="Digital experiences" />
          <br />
          <em className="font-normal italic">
            <Words text="that make an" />{" "}
            <span className="relative inline-block">
              <Words text="impact." />
              <BrushUnderline />
            </span>
          </em>
        </motion.h1>

        {/* paragraph with marker-highlighted keywords */}
        <motion.p
          variants={item}
          className="mt-5 max-w-md text-sm leading-relaxed text-[#43544A] sm:text-[15px] md:max-w-xl"
        >
          I&apos;m <Marker delay={1.3}>{site.name}</Marker>, a Full Stack
          Developer who builds modern, responsive, and scalable web
          applications with <Marker delay={1.6}>React</Marker>,{" "}
          <Marker delay={1.75}>Next.js</Marker>, and{" "}
          <Marker delay={1.9}>Node.js</Marker>.
        </motion.p>

        {/* pill → work + magnetic contact button */}
        <motion.div
          variants={item}
          className="mt-6 flex w-full max-w-md items-center gap-1 rounded-full bg-white/70 p-1.5 shadow-[0_8px_30px_rgba(30,43,34,0.14)] backdrop-blur"
        >
          <a
            href="#projects"
            className="group flex min-h-11 flex-1 items-center gap-2 truncate px-4 text-left text-sm text-[#5B6B60] transition hover:text-[#1E2B22]"
          >
            <span className="relative">
              View my work
              <span
                aria-hidden
                className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                style={{ background: TERRA }}
              />
            </span>
            <ArrowUpRight
              size={15}
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
            />
          </a>
          <MagneticCta href="#contact">Get in Touch</MagneticCta>
        </motion.div>

        {/* handwritten stamp + sketched arrow */}
        <motion.div variants={item} className="relative mt-3">
          <ScribbleArrow />
          <a
            href={site.resumePath}
            download
            className={`${hand.className} inline-flex -rotate-2 items-center gap-1.5 rounded-full border border-dashed border-[#1E2B22]/30 bg-[#E6E2CE]/90 px-4 py-1 text-lg text-[#33463A] shadow-sm transition hover:rotate-0 hover:bg-[#EDE9D4]`}
          >
            <motion.span
              aria-hidden
              className="inline-flex"
              animate={reduce ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Download size={14} />
            </motion.span>
            Download my resume, it&apos;s free
          </a>
        </motion.div>
      </motion.div>

      {/* ───────── Corners ───────── */}
      <div className="absolute bottom-6 left-5 z-20 flex items-center gap-2 sm:left-8">
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-[#1E2B22] backdrop-blur transition hover:bg-white"
        >
          <GitHubIcon className="h-5 w-5" />
        </a>
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-[#1E2B22] backdrop-blur transition hover:bg-white"
        >
          <LinkedInIcon className="h-5 w-5" />
        </a>
        <span className="ml-1 hidden text-sm text-white/90 sm:inline">
          {site.location}
        </span>
      </div>

    </section>
  );
}

/* ───────────────────────── Text pieces ───────────────────────── */

const ROLES = [
  "Portfolio",
  "Full Stack Developer",
  "React & Next.js",
  "Node.js & ASP.NET Core",
];

/* Small chip: the S logo draws itself, the label rolls through my roles */
// function RoleChip() {
//   const reduce = useReducedMotion();
//   const [i, setI] = useState(0);

//   useEffect(() => {
//     if (reduce) return;
//     const id = setInterval(() => setI((v) => (v + 1) % ROLES.length), 2600);
//     return () => clearInterval(id);
//   }, [reduce]);

//   return (
//     <span className="inline-flex h-8 w-[17rem] max-w-full items-center justify-center gap-2.5 rounded-full border border-[#1E2B22]/15 bg-white/40 px-4 backdrop-blur">
//       <span className="sr-only">Portfolio · Full Stack Developer</span>
//       <svg
//         viewBox="12 4 72 88"
//         fill="none"
//         aria-hidden
//         className="h-4 w-auto shrink-0"
//       >
//         <motion.path
//           d={S_PATH}
//           stroke={TERRA}
//           strokeWidth={14}
//           strokeLinecap="round"
//           initial={reduce ? false : { pathLength: 0 }}
//           animate={{ pathLength: 1 }}
//           transition={{ duration: 1.4, delay: 0.6, ease: "easeInOut" }}
//         />
//       </svg>
//       <span aria-hidden className="relative block h-4 flex-1 overflow-hidden">
//         <AnimatePresence mode="wait" initial={false}>
//           <motion.span
//             key={i}
//             className="absolute inset-0 flex items-center justify-center whitespace-nowrap text-[10px] uppercase tracking-[0.28em] text-[#4F6055] sm:text-[11px]"
//             initial={reduce ? false : { y: "100%" }}
//             animate={{ y: 0 }}
//             exit={{ y: "-100%" }}
//             transition={{ duration: 0.4, ease: EASE }}
//           >
//             {ROLES[i]}
//           </motion.span>
//         </AnimatePresence>
//       </span>
//     </span>
//   );
// }

/* Each word slides up from behind a clipping mask (stagger comes from the h1) */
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

/* Hand-drawn pen-path underline with two anchor squares (like the logo) */
function BrushUnderline() {
  const reduce = useReducedMotion();
  const anchor =
    "absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 border bg-[#D3DEC6]";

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
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 1.2, ease: "easeInOut" }}
        />
      </svg>
      {[
        ["2%", "60%"],
        ["98%", "55%"],
      ].map(([l, t], i) => (
        <motion.span
          key={l}
          className={anchor}
          style={{ left: l, top: t, borderColor: TERRA }}
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: i === 0 ? 1.15 : 2.05,
            type: "spring",
            stiffness: 320,
          }}
        />
      ))}
    </span>
  );
}

/* Keyword with a highlighter-pen sweep behind it */
function Marker({
  children,
  delay = 1.2,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <span className="relative inline-block whitespace-nowrap px-0.5 font-medium text-[#1E2B22]">
      <motion.span
        aria-hidden
        className="absolute inset-x-0 bottom-0.5 -z-10 h-[0.6em] origin-left rounded-sm"
        style={{ background: "rgba(208,96,58,0.28)" }}
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay, ease: EASE }}
      />
      {children}
    </span>
  );
}

/* Dark CTA that leans toward the mouse; the arrow circle turns on hover */
function MagneticCta({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });

  function onMove(e: ReactPointerEvent<HTMLSpanElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <span
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="-m-2 inline-flex p-2"
    >
      <motion.a
        href={href}
        style={{ x: sx, y: sy, background: INK }}
        className="group inline-flex min-h-11 items-center gap-2 rounded-full pl-5 pr-2 text-xs font-medium text-[#F1EFE2]"
      >
        {children}
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#F1EFE2] text-[#1E2B22] transition-transform duration-300 group-hover:-rotate-45">
          <ArrowRight size={14} aria-hidden />
        </span>
      </motion.a>
    </span>
  );
}

/* Sketched arrow from the resume stamp up to the pill */
function ScribbleArrow() {
  const reduce = useReducedMotion();
  const common = {
    stroke: INK,
    strokeOpacity: 0.55,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg
      viewBox="0 0 60 48"
      fill="none"
      aria-hidden
      className="pointer-events-none absolute -left-12 -top-7 hidden h-10 w-12 sm:block"
    >
      <motion.path
        d="M6 42 C8 20 26 10 50 8"
        {...common}
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay: 2.0, ease: "easeOut" }}
      />
      <motion.path
        d="M42 2 L51 8 L43 15"
        {...common}
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, delay: 2.65 }}
      />
    </svg>
  );
}

/* ───────────────────────── Sailboat ─────────────────────────
   Drawn in a 120 x 90 box. The waterline is at y = 62, so the hull sits
   half in the water, with a faded reflection and ripples below it.
   The svg is placed so that the waterline lands exactly on the horizon. */

function Boat() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute z-0"
      style={{
        width: "var(--bw)",
        /* svg height = 0.75 * bw; waterline is 28/90 of it above the bottom */
        bottom: "calc(var(--wh) - var(--bw) * 0.2333)",
        left: reduce ? "58%" : 0,
      }}
      initial={reduce ? false : { x: "18vw" }}
      animate={
        reduce ? undefined : { x: ["18vw", "110vw", "-20vw", "18vw"] }
      }
      transition={{
        duration: 52,
        /* 92vw visible trip, instant jump while off-screen, then 38vw back to the start */
        times: [0, 0.7077, 0.7078, 1],
        ease: "linear",
        repeat: Infinity,
      }}
    >
      <motion.svg
        viewBox="0 0 120 90"
        fill="none"
        className="block h-auto w-full"
        style={{ transformOrigin: "50% 69%" }}
        animate={
          reduce
            ? undefined
            : { y: [0, -2, 0, 1.5, 0], rotate: [0, 1.4, 0, -1.4, 0] }
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="boat-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask
            id="boat-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="62"
            width="120"
            height="28"
          >
            <rect x="0" y="62" width="120" height="28" fill="url(#boat-fade)" />
          </mask>

          <g id="boat-art">
            {/* main sail (behind the mast) */}
            <path d="M52 10 C41 26 29 40 22 52 L52 52 Z" fill="#F4F2E6" />
            <path
              d="M52 10 C46 24 38 38 30 52 L22 52 C29 40 41 26 52 10 Z"
              fill="#DDD8C3"
            />
            {/* jib (in front of the mast) */}
            <path d="M62 16 C78 30 92 42 100 52 L62 52 Z" fill={TERRA} />
            {/* mast + flag */}
            <rect x="56" y="6" width="2.2" height="50" rx="1" fill={INK} />
            <path d="M58 6 L47 9 L58 12 Z" fill={TERRA} />
            {/* hull */}
            <path
              d="M12 56 L108 56 C103 65 94 68 86 68 L34 68 C24 68 16 64 12 56 Z"
              fill={INK}
            />
            <path
              d="M14 59.5 L106 59.5"
              stroke={TERRA}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </defs>

        {/* reflection (mirrored around the waterline, fading out) */}
        <g mask="url(#boat-mask)">
          <g transform="translate(0 124) scale(1 -1)" opacity="0.28">
            <use href="#boat-art" />
          </g>
        </g>

        {/* the boat */}
        <use href="#boat-art" />

        {/* ripples + wake */}
        {[
          "M0 69 H30",
          "M6 74 H36",
          "M44 72 H82",
          "M16 79 H44",
          "M70 77 H104",
        ].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="#fff"
            strokeWidth={1.2}
            strokeLinecap="round"
            initial={{ opacity: 0.15 }}
            animate={reduce ? undefined : { opacity: [0.15, 0.55, 0.15] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: i * 0.45,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.svg>
    </motion.div>
  );
}

/* ───────────────────────── Artwork ─────────────────────────
   Drawn in a 1200 x 200 box (y 130 → 330 of the original artwork).
   The horizon sits at 40% of the box height. */

const HAIR: { d: string; w: number; c: string; o: number }[] = [
  { d: "M30 214 C170 168 330 250 520 206 S860 170 1000 212 S1130 196 1175 214", w: 7, c: "#B8451F", o: 0.9 },
  { d: "M60 226 C210 190 360 262 560 222 S880 196 1030 230 S1120 214 1160 228", w: 5, c: "#8E2F16", o: 0.85 },
  { d: "M110 198 C250 160 410 228 600 190 S900 160 1060 196", w: 9, c: "#D0603A", o: 0.8 },
  { d: "M180 238 C300 214 440 270 620 236 S880 214 980 242", w: 6, c: "#B8451F", o: 0.8 },
  { d: "M260 186 C380 152 520 206 640 180 S850 150 940 184", w: 11, c: "#C9532A", o: 0.85 },
  { d: "M20 222 C120 204 190 240 300 226", w: 3, c: "#8E2F16", o: 0.7 },
  { d: "M900 230 C990 210 1080 246 1185 224", w: 3, c: "#8E2F16", o: 0.7 },
  { d: "M300 208 C420 190 520 226 640 208 S820 192 900 210", w: 14, c: "#A93B1A", o: 0.75 },
];

/* x, y-start, y-end: drips running down into the water */
const DRIPS: [number, number, number][] = [
  [340, 236, 282],
  [470, 246, 300],
  [560, 258, 290],
  [620, 262, 312],
  [760, 248, 296],
  [880, 236, 276],
];

function Art() {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 130 1200 200"
      fill="none"
      role="img"
      aria-label="Illustration: red brush strokes crossing the horizon"
      className="absolute left-1/2 z-0 -translate-x-1/2"
      style={{
        width: "var(--w)",
        height: "calc(var(--w) / 6)",
        /* horizon (40% down the svg) lands exactly on the top of the water */
        bottom: "calc(var(--wh) - var(--w) * 0.1)",
      }}
    >
      <defs>
        {/* rough, hand-painted edges */}
        <filter id="s-rough" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="3"
            seed="4"
            result="n"
          />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="9" />
        </filter>
      </defs>

      {/* drips into the water */}
      {DRIPS.map(([x, y0, y1], i) => (
        <motion.path
          key={x}
          d={`M${x} ${y0} L${x} ${y1}`}
          stroke={TERRA}
          strokeWidth={2.5}
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.65 }}
          transition={{ duration: 0.9, delay: 1.5 + i * 0.15, ease: "easeIn" }}
        />
      ))}
    </svg>
  );
}