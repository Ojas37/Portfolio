"use client";

import { useCallback, useEffect, useState } from "react";
import { projects, type Project } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { About } from "./About";
import { Achievements } from "./Achievements";
import { AiAssistantPanel } from "./AiAssistantPanel";
import { BackToTop } from "./BackToTop";
import { CommandPalette } from "./CommandPalette";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { ProjectModal } from "./ProjectModal";
import { Projects } from "./Projects";
import { ScrollProgress } from "./ScrollProgress";
import { Skills } from "./Skills";
import { Timeline } from "./Timeline";

export function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  const handleSelectProjectSlug = useCallback((slug: string) => {
    const found = projects.find((project) => project.slug === slug);
    if (found) {
      setSelectedProject(found);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="bg-ink text-bg sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-[0.14em] focus:uppercase"
      >
        Skip to content
      </a>

      <ScrollProgress />

      <Navbar
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onOpenAI={siteConfig.features.enableAI ? () => setAiOpen(true) : undefined}
      />

      <main id="main-content">
        <Hero onSelectProjectSlug={handleSelectProjectSlug} />
        <About />
        <Projects onSelectProject={setSelectedProject} />
        <Timeline />
        <Skills />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
      />

      {siteConfig.features.enableAI ? (
        <AiAssistantPanel open={aiOpen} onClose={() => setAiOpen(false)} />
      ) : null}
    </>
  );
}
