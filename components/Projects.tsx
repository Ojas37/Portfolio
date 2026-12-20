"use client";

import { useMemo, useRef, useState } from "react";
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
  const filterRowRef = useRef<HTMLDivElement>(null);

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

  const handleSelectFilter = (value: FilterValue, buttonEl: HTMLButtonElement) => {
    setActiveFilter(value);
    buttonEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <Section id="work">
      <SectionHeading
        eyebrow="SELECTED WORK"
        headingBefore="Things I've "
        headingItalic="built"
        description="13 projects across LLM & RAG pipelines, MCP/multi-agent systems, NLP, computer vision, applied ML, and shipped client web work—with measured metrics and transparent variance notes."
      />

      {/* Filter pills: horizontal snap-scroll row on mobile with right fade edge, wrapped on md+ */}
      <div className="relative mb-8 sm:mb-9">
        <div
          ref={filterRowRef}
          role="group"
          aria-label="Filter projects by category"
          className="scrollbar-none -mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pr-10 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pr-0 md:pb-0"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={(e) => handleSelectFilter(filter.value, e.currentTarget)}
                aria-pressed={isActive}
                className={`tap-feedback inline-flex min-h-[44px] shrink-0 cursor-pointer snap-start items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors ${
                  isActive
                    ? "bg-ink text-bg border-ink"
                    : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"
                }`}
              >
                <span className="whitespace-nowrap">{filter.value}</span>
                <span className={isActive ? "opacity-90" : ""}>({filter.count})</span>
              </button>
            );
          })}
        </div>
        <div
          aria-hidden="true"
          className="from-bg pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l to-transparent md:hidden"
        />
      </div>

      {/* Flagship row when viewing All */}
      {featuredProjects.length > 0 ? (
        <div className="mb-6 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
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
            delay={Math.min(index * 0.04, 0.2)}
          />
        ))}
      </div>
    </Section>
  );
}
