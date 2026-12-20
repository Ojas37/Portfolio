"use client";

import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <Section id="work">
      <SectionHeading
        eyebrow="SELECTED WORK"
        headingBefore="Things I've "
        headingItalic="built"
        description="End-to-end LLM, RAG, and multi-agent systems—each evaluated on retrieval quality, latency, or real workflow impact."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onOpen={onSelectProject}
            delay={index * 0.08}
          />
        ))}
      </div>
    </Section>
  );
}
