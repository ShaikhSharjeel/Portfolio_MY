import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { ExperienceSection } from "@/components/experience";
import { ProjectsSection } from "@/components/projects";
import { SkillsSection } from "@/components/skills";
import { WhatIBring } from "@/components/what-i-bring";
import { LeetCodeSection } from "@/components/leetcode";
import { ContactSection } from "@/components/contact";
import { Footer } from "@/components/footer";
import { CodeBackground } from "@/components/code-background";

export default function HomePage() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <CodeBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <WhatIBring />
        <LeetCodeSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
