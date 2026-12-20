"use client";

import { useMemo, useState } from "react";
import { projectCategories, projects, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

type FilterValue = "All" | ProjectCategory;

export function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");

  const filters = useMemo<{ value: FilterValue; count: number }[]>(() => {
    return [
      { value: "All", count: projects.length },
      ...projectCategories.map((category) => ({
        value: category,
        count: projects.filter((p) => p.category === category).length,
      })),
    ];
  }, []);

  const filtered = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const featuredProjects = useMemo(
    () => (activeFilter === "All" ? filtered.filter((p) => p.featured) : []),
    [activeFilter, filtered],
  );

  const regularProjects = useMemo(
    () => (activeFilter === "All" ? filtered.filter((p) => !p.featured) : filtered),
    [activeFilter, filtered],
  );

  return (
    <Section id="work">
      <SectionHeading
        eyebrow="SELECTED WORK"
        headingBefore="Things I've "
        headingItalic="built"
        description="13 projects across LLM & RAG pipelines, MCP/multi-agent systems, NLP, computer vision, applied ML, and shipped client web work—with measured metrics and transparent variance notes."
      />

      {/* Filter pills */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-9 flex flex-wrap gap-2"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              aria-pressed={isActive}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-[10.5px] font-medium tracking-[0.14em] uppercase transition-colors ${
                isActive
                  ? "bg-ink text-bg border-ink"
                  : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"
              }`}
            >
              <span>{filter.value}</span>
              <span className={isActive ? "opacity-75" : "opacity-60"}>({filter.count})</span>
            </button>
          );
        })}
      </div>

      {/* Flagship row when viewing All */}
      {featuredProjects.length > 0 ? (
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpen={onSelectProject}
              delay={index * 0.06}
              featuredLayout
            />
          ))}
        </div>
      ) : null}

      {/* Remaining / filtered grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {regularProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onOpen={onSelectProject}
            delay={Math.min(index * 0.04, 0.24)}
          />
        ))}
      </div>
    </Section>
  );
}
