"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type MotionProps,
} from "framer-motion";
import { X } from "lucide-react";
import { Cormorant_Garamond } from "next/font/google";
import { nav, site } from "@/data/site";
import Image from "next/image";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

/* Same palette as the hero (navbar stays light on every section) */
const INK = "#1E2B22";
const TERRA = "#B8451F";
const PAPER = "#F4F2E6";
const MUTED = "#5B6B60";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;
const CURTAIN = [0.76, 0, 0.24, 1] as const;

/* Inverse-corner pieces for the "hanging tab" look (colour = PAPER) */
const cornerBase = "pointer-events-none absolute top-0 h-3 w-3 bg-[#F4F2E6]";
const cornerOnRight = `${cornerBase} left-full [-webkit-mask-image:radial-gradient(circle_at_100%_100%,transparent_12px,#000_12.5px)] [mask-image:radial-gradient(circle_at_100%_100%,transparent_12px,#000_12.5px)]`;
const cornerOnLeft = `${cornerBase} right-full [-webkit-mask-image:radial-gradient(circle_at_0%_100%,transparent_12px,#000_12.5px)] [mask-image:radial-gradient(circle_at_0%_100%,transparent_12px,#000_12.5px)]`;

const S_PATH =
  "M68 26 C68 12 28 12 28 32 C28 52 68 44 68 64 C68 84 28 84 28 70";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  // Smooth scroll WITHOUT putting #section in the URL
  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    setActive(href);
    // wait one tick so the mobile menu's scroll-lock is released first
    setTimeout(() => {
      if (href === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }, 0);
  };

  // Remove any #hash already present on page load
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  }, []);

  // Scroll-spy
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Close menu on Escape, lock body scroll, give focus back to the toggle
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  // If the window grows to desktop while the sidebar is open, close it
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* Curtain layer: slides in from the right (or just fades if reduced motion) */
  const layer = (enterDelay: number, exitDelay: number): MotionProps =>
    reduce
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1, transition: { duration: 0.2 } },
          exit: { opacity: 0, transition: { duration: 0.15 } },
        }
      : {
          initial: { x: "105%" },
          animate: {
            x: 0,
            transition: { duration: 0.6, ease: CURTAIN, delay: enterDelay },
          },
          exit: {
            x: "105%",
            transition: { duration: 0.5, ease: CURTAIN, delay: exitDelay },
          },
        };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main"
        className="relative flex items-start justify-between"
      >
        {/* LEFT TAB — logo */}
        <a
          href="#home"
          onClick={(e) => go(e, "#home")}
          aria-label={`${site.name} — home`}
          className="pointer-events-auto relative flex h-11 items-center rounded-br-xl bg-[#F4F2E6] pl-3 pr-4"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E2B22]">
            <Image
              src="/s-logo-white-clean.svg"
              alt={site.name}
              width={22}
              height={22}
              priority
            />
          </span>
          <span aria-hidden className={cornerOnRight} />
        </a>

        {/* CENTER TAB — links */}
        <ul className="pointer-events-auto absolute left-1/2 top-0 hidden h-11 -translate-x-1/2 items-center gap-7 rounded-b-xl bg-[#F4F2E6] px-6 md:flex">
          <span aria-hidden className={cornerOnLeft} />
          {nav.map((item) => {
            const isActive = active === item.href;
            return (
              <li key={item.href} className="relative">
                <a
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className="text-[13px] transition-colors hover:text-[#1E2B22]"
                  style={{
                    color: isActive ? INK : MUTED,
                    fontWeight: isActive ? 500 : 400,
                  }}
                >
                  {item.label}
                </a>
                {isActive ? (
                  <motion.span
                    layoutId="nav-dot"
                    aria-hidden
                    className="absolute inset-x-0 -bottom-1.5 mx-auto h-1 w-1 rounded-full"
                    style={{ background: TERRA }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
              </li>
            );
          })}
          <span aria-hidden className={cornerOnRight} />
        </ul>

        {/* RIGHT TAB — CTA / menu button */}
        <div className="pointer-events-auto relative flex h-11 items-center rounded-bl-xl bg-[#F4F2E6] p-1.5 pl-3">
          <span aria-hidden className={cornerOnLeft} />
          <a
            href="#contact"
            onClick={(e) => go(e, "#contact")}
            className="hidden h-8 items-center rounded-full px-4 text-xs font-medium text-[#F1EFE2] transition hover:opacity-85 md:inline-flex"
            style={{ background: INK }}
          >
            Get in Touch
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F1EFE2] md:hidden"
            style={{ background: INK }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Burger open={open} />
          </button>
        </div>

        {/* MOBILE SIDEBAR — ink-brush curtain */}
        <AnimatePresence>
          {open && (
            <>
              {/* scrim */}
              <motion.div
                key="scrim"
                aria-hidden
                className="pointer-events-auto fixed inset-0 z-[60] backdrop-blur-[2px] md:hidden"
                style={{ background: "rgba(30,43,34,0.45)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                onClick={() => setOpen(false)}
              />

              {/* terracotta layer: arrives first, leaves last, peeks out as a brush edge */}
              <motion.div
                key="ink"
                aria-hidden
                className="pointer-events-none fixed inset-y-0 right-0 z-[61] md:hidden"
                style={{
                  width: "calc(min(86vw, 360px) + 18px)",
                  background: TERRA,
                }}
                {...layer(0, 0.1)}
              >
                <Edge color={TERRA} />
              </motion.div>

              {/* paper panel */}
              <motion.aside
                key="panel"
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                className="pointer-events-auto fixed inset-y-0 right-0 z-[62] flex flex-col overflow-hidden md:hidden"
                style={{ width: "min(86vw, 360px)", background: PAPER }}
                {...layer(0.12, 0)}
              >
                <Edge color={PAPER} />

                {/* S logo that draws itself in the corner */}
                <svg
                  viewBox="0 0 96 96"
                  fill="none"
                  aria-hidden
                  className="pointer-events-none absolute -bottom-8 -right-8 h-52 w-52"
                >
                  <motion.path
                    d={S_PATH}
                    stroke={TERRA}
                    strokeWidth={10}
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.14 }}
                    transition={{ duration: 1.4, delay: 0.7, ease: "easeInOut" }}
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between px-6 pt-4">
                  <span
                    className="text-[10px] uppercase tracking-[0.28em]"
                    style={{ color: MUTED }}
                  >
                    Menu
                  </span>
                  <button
                    type="button"
                    autoFocus
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F1EFE2] transition hover:opacity-85"
                    style={{ background: INK }}
                  >
                    <X size={16} aria-hidden />
                  </button>
                </div>

                <ul className="relative z-10 flex flex-1 flex-col justify-center gap-1 px-6">
                  {nav.map((item, i) => {
                    const isActive = active === item.href;
                    return (
                      <motion.li
                        key={item.href}
                        initial={reduce ? false : { opacity: 0, x: 36 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.35 + i * 0.06,
                          duration: 0.5,
                          ease: EASE,
                        }}
                      >
                        <a
                          href={item.href}
                          onClick={(e) => go(e, item.href)}
                          aria-current={isActive ? "page" : undefined}
                          className="group flex min-h-12 items-baseline gap-4 py-1.5"
                        >
                          <span
                            className="font-mono text-[11px]"
                            style={{ color: TERRA }}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`${serif.className} relative text-[2.4rem] leading-none ${
                              isActive ? "italic" : ""
                            }`}
                            style={{ color: INK }}
                          >
                            {item.label}
                            <span
                              aria-hidden
                              className="absolute -bottom-1 left-0 h-[3px] w-0 rounded-full transition-all duration-300 group-hover:w-full"
                              style={{ background: TERRA }}
                            />
                          </span>
                          {isActive ? (
                            <span
                              aria-hidden
                              className="h-1.5 w-1.5 self-center rounded-full"
                              style={{ background: TERRA }}
                            />
                          ) : null}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>

                <motion.div
                  className="relative z-10 px-6 pb-8"
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.35 + nav.length * 0.06,
                    duration: 0.5,
                    ease: EASE,
                  }}
                >
                  <a
                    href="#contact"
                    onClick={(e) => go(e, "#contact")}
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-full text-sm font-medium text-[#F1EFE2] transition hover:opacity-85"
                    style={{ background: INK }}
                  >
                    Get in Touch
                  </a>
                  <a
                    href={site.resumePath}
                    download
                    className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-full border text-sm font-medium transition hover:bg-black/5"
                    style={{ color: INK, borderColor: "rgba(30,43,34,0.2)" }}
                  >
                    Download Resume
                  </a>
                  <p className="mt-5 text-xs" style={{ color: MUTED }}>
                    {site.location}
                  </p>
                </motion.div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

/* Brush-like wavy left edge for a sidebar layer */
function Edge({ color }: { color: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 400"
      preserveAspectRatio="none"
      className="pointer-events-none absolute right-full top-0 h-full w-[18px]"
    >
      <path
        d="M20 0 V400 H10 C2 370 18 340 8 310 C0 280 16 250 8 220 C0 190 16 160 8 130 C0 100 16 70 8 40 C4 20 10 10 10 0 Z"
        fill={color}
      />
    </svg>
  );
}

/* Two bars that morph into an X */
function Burger({ open }: { open: boolean }) {
  const bar = "absolute left-0 h-[1.5px] w-4 rounded bg-current";
  return (
    <span className="relative block h-3 w-4" aria-hidden>
      <motion.span
        className={`${bar} top-0`}
        animate={open ? { y: 5.25, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
      />
      <motion.span
        className={`${bar} bottom-0`}
        animate={open ? { y: -5.25, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
      />
    </span>
  );
}