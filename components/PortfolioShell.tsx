"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { About } from "./About";
import { Achievements } from "./Achievements";
import { BackToTop } from "./BackToTop";
import type { CertificateProof } from "./CertificateLightbox";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Leadership } from "./Leadership";
import { Navbar } from "./Navbar";
import { Projects } from "./Projects";
import { ScrollProgress } from "./ScrollProgress";
import { Skills } from "./Skills";
import { Timeline } from "./Timeline";

const ProjectModal = dynamic(
  () => import("./ProjectModal").then((mod) => ({ default: mod.ProjectModal })),
  { ssr: false },
);

const CertificateLightbox = dynamic(
  () => import("./CertificateLightbox").then((mod) => ({ default: mod.CertificateLightbox })),
  { ssr: false },
);

const CommandPalette = dynamic(
  () => import("./CommandPalette").then((mod) => ({ default: mod.CommandPalette })),
  { ssr: false },
);

const AiAssistantPanel = dynamic(
  () => import("./AiAssistantPanel").then((mod) => ({ default: mod.AiAssistantPanel })),
  { ssr: false },
);

export function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateProof | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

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
        <Hero />
        <About />
        <Projects onSelectProject={setSelectedProject} />
        <Timeline onOpenCertificate={setSelectedCertificate} />
        <Skills />
        <Achievements onOpenCertificate={setSelectedCertificate} />
        <Leadership />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <CertificateLightbox
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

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
