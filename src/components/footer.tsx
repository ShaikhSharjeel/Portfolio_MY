import Image from "next/image";
import { Caveat, Cormorant_Garamond } from "next/font/google";
import { ArrowUp } from "lucide-react";
import { nav, site, socials } from "@/data/site";
import { CurrentYear } from "./current-year";
import { GitHubIcon, LinkedInIcon } from "./icons";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const hand = Caveat({ subsets: ["latin"], weight: ["500"], display: "swap" });

const INK = "#1E2B22";
const TERRA_SOFT = "#FF6A45";
const CREAM = "#F1EFE2";
const ABOVE = "#EEF1E3"; // colour of the Contact section sitting above

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export function Footer() {
  const firstName = site.name.split(" ")[0];

  return (
    <footer
      className="relative isolate overflow-hidden"
      style={{ background: INK, color: CREAM }}
    >
      {/* wavy brush edge from the section above */}
      <svg
        aria-hidden
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-7 w-full sm:h-10"
      >
        <path
          d="M0 0 H1200 V14 C1100 34 1000 4 900 18 S700 38 600 20 S400 2 300 18 S100 36 0 16 Z"
          fill={ABOVE}
        />
      </svg>

      {/* grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] mix-blend-screen"
        style={{ backgroundImage: GRAIN }}
      />

      {/* giant faint name */}
      {/* <p
        aria-hidden
        className={`${serif.className} pointer-events-none absolute -bottom-6 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap text-[26vw] font-medium italic leading-none sm:-bottom-10 lg:text-[20rem]`}
        style={{ color: "rgba(241,239,226,0.05)" }}
      >
        {firstName}
      </p> */}

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-12 pt-24 sm:px-8 sm:pt-28 md:grid-cols-[1.2fr_1fr_auto]">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F1EFE2]/20">
              <Image
                src="/s-logo-white-clean.svg"
                alt=""
                width={22}
                height={22}
              />
            </span>
            {/* <p className="text-xl font-bold tracking-tight">
              {site.wordmark.slice(0, -1)}
              <span style={{ color: TERRA_SOFT }}>.</span>
            </p> */}
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F1EFE2]/65">
            {site.name} — {site.role}. Building modern web applications with
            React, Next.js and Node.js.
          </p>
          <p
            className={`${hand.className} mt-4 -rotate-2 text-2xl`}
            style={{ color: TERRA_SOFT }}
          >
            thanks for stopping by
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="group inline-flex items-center gap-2 text-[#F1EFE2]/65 transition hover:text-[#F1EFE2]"
                >
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 border border-[#FF6A45] transition group-hover:bg-[#FF6A45]"
                  />
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-start gap-3 md:justify-end">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F1EFE2]/25 text-[#F1EFE2]/70 transition duration-300 hover:-translate-y-0.5 hover:border-[#FF6A45] hover:bg-[#FF6A45] hover:text-[#1E2B22]"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F1EFE2]/25 text-[#F1EFE2]/70 transition duration-300 hover:-translate-y-0.5 hover:border-[#FF6A45] hover:bg-[#FF6A45] hover:text-[#1E2B22]"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div className="border-t border-dashed border-[#F1EFE2]/20">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 text-xs text-[#F1EFE2]/60 sm:px-8">
          <p>
            © <CurrentYear fallback={2026} /> {site.name}. All rights reserved.
          </p>
          {/* <a
            href="#home"
            className="group inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 transition hover:text-[#F1EFE2]"
          >
            Back to top
            <ArrowUp
              size={14}
              aria-hidden
              className="transition-transform group-hover:-translate-y-0.5"
            />
          </a> */}
        </div>
      </div>
    </footer>
  );
}