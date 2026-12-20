"use client";

import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./ui/BrandIcons";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { StatPill } from "./ui/StatPill";
import { Tag } from "./ui/Tag";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  delay?: number;
}

export function ProjectCard({ project, onOpen, delay = 0 }: ProjectCardProps) {
  const hasGithub = project.github.trim().length > 0;
  const hasDemo = project.demo.trim().length > 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={`glass-card group hover:border-border-strong flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
        project.highlight ? "ring-accent/20 ring-1 lg:col-span-2 lg:p-8" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-accent-text font-mono text-[11px] font-medium tracking-[0.2em] uppercase">
          PROJECT {project.index}
        </span>
        {project.highlight ? <Tag tone="teal">Featured Build</Tag> : null}
      </div>

      <h3 className="text-ink group-hover:text-accent-text mt-4 font-serif text-3xl leading-[1.06] tracking-[-0.015em] transition-colors sm:text-[34px]">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="cursor-pointer rounded text-left"
        >
          {project.title}
        </button>
      </h3>

      <p className="text-muted mt-3 max-w-2xl text-[15px] leading-relaxed">{project.oneLiner}</p>

      {/* Prominent Headline Metrics */}
      <div className="mt-5 flex flex-wrap gap-2">
        {project.headlineMetrics.map((metric, idx) => (
          <StatPill key={metric} tone={idx === 0 ? "accent" : idx === 1 ? "teal" : "ink"}>
            {metric}
          </StatPill>
        ))}
      </div>

      {/* Stack tags */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-auto pt-6">
        <div className="border-border flex flex-wrap items-center gap-2.5 border-t pt-5">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
          >
            <span>View details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {hasGithub ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border-strong bg-surface text-ink hover:border-accent hover:text-accent-text inline-flex h-10 items-center gap-1.5 rounded-full border px-4 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : null}

          {hasDemo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="border-accent/35 bg-accent-soft text-accent-text hover:bg-accent hover:text-accent-ink inline-flex h-10 items-center gap-1.5 rounded-full border px-4 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
