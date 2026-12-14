"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Cormorant_Garamond } from "next/font/google";
import type { Project } from "@/data/types";
import { GitHubIcon } from "./icons";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const INK = "#1E2B22";
const TERRA = "#B8451F";
const TERRA_SOFT = "#FF6A45";
const SECTION = "#EEF1E3";

/* soft cover tints for projects without a screenshot */
const TINTS = ["#CFDCC2", "#EBCDBD", "#E6E2CE", "#BCD3C4"];

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const { featured } = project;
  const isLive = project.links.some((l) => l.kind === "live");
  const anchor = "absolute h-1.5 w-1.5 border";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.08,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      whileHover={{ y: -5 }}
      className={`group flex flex-col ${featured ? "lg:col-span-2" : ""}`}
    >
      {/* frame name strip, like an artboard label */}
      <div className="mb-2 flex items-center justify-between px-1 font-mono text-[11px] text-[#5B6B60]">
        <span>
          {String(index + 1).padStart(2, "0")} · {project.slug}
        </span>
        {isLive ? (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            live
          </span>
        ) : null}
      </div>

      <div className="relative flex flex-1 flex-col">
        {/* selection box on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-1.5 z-10 rounded-[1.1rem] border border-dashed opacity-0 transition-opacity duration-300 group-hover:opacity-100"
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

        <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#1E2B22]/10 bg-white/60 backdrop-blur transition-colors duration-300 group-hover:bg-white/85">
          {/* Cover: real screenshot if provided, otherwise a generated cover */}
          <div
            className={`relative overflow-hidden ${
              featured ? "h-56 sm:h-72" : "h-40"
            }`}
          >
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                fill
                sizes={
                  featured
                    ? "(min-width:1024px) 66vw, 100vw"
                    : "(min-width:1024px) 33vw, 100vw"
                }
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            ) : (
              <GeneratedCover title={project.title} index={index} />
            )}
            {featured ? (
              <span
                className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-[#F1EFE2]"
                style={{ background: INK }}
              >
                <span
                  aria-hidden
                  className="h-1.5 w-1.5"
                  style={{ background: TERRA_SOFT }}
                />
                Featured
              </span>
            ) : null}
          </div>

          <div className="flex flex-1 flex-col p-6">
            <p className="font-mono text-xs" style={{ color: TERRA }}>
              {project.tagline}
            </p>
            <h3
              className={`${serif.className} mt-1.5 font-medium leading-tight tracking-tight ${
                featured ? "text-3xl sm:text-4xl" : "text-2xl"
              }`}
              style={{ color: INK }}
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#43544A] sm:text-[15px]">
              {project.description}
            </p>

            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-label="Technology stack"
            >
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center rounded-full border border-[#1E2B22]/15 bg-white/50 px-3 py-1 font-mono text-xs text-[#4F6055]"
                >
                  {t}
                </li>
              ))}
            </ul>

            {project.links.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2 pt-1">
                {project.links.map((l) => {
                  const live = l.kind === "live";
                  return (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition ${
                        live
                          ? "text-[#F1EFE2] hover:opacity-85"
                          : "border border-[#1E2B22]/20 text-[#1E2B22] hover:bg-white"
                      }`}
                      style={live ? { background: INK } : undefined}
                    >
                      {l.kind === "repo" ? (
                        <GitHubIcon className="h-4 w-4" />
                      ) : null}
                      {l.label}
                      {live ? <ArrowUpRight size={15} aria-hidden /> : null}
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* Generated cover: tinted canvas with dot grid, a design object and big initials */
function GeneratedCover({ title, index }: { title: string; index: number }) {
  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  const shape = index % 3;

  return (
    <div
      aria-hidden
      className="absolute inset-0 transition duration-700 group-hover:scale-105"
      style={{ background: TINTS[index % TINTS.length] }}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(rgba(30,43,34,0.16) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="absolute -right-4 -top-4 h-44 w-44"
      >
        {shape === 0 ? (
          <circle cx="70" cy="60" r="38" fill={TERRA} fillOpacity={0.3} />
        ) : null}
        {shape === 1 ? (
          <rect
            x="32"
            y="22"
            width="76"
            height="76"
            rx="16"
            fill={INK}
            fillOpacity={0.12}
            transform="rotate(12 70 60)"
          />
        ) : null}
        {shape === 2 ? (
          <path
            d="M70 18 L112 98 L28 98 Z"
            fill="#5C8A71"
            fillOpacity={0.35}
            strokeLinejoin="round"
          />
        ) : null}
      </svg>
      <span
        className={`${serif.className} absolute bottom-1 left-5 select-none text-7xl font-medium tracking-tight sm:text-8xl`}
        style={{ color: INK, opacity: 0.12 }}
      >
        {initials}
      </span>
    </div>
  );
}