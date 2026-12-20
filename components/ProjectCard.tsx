"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { GitHubIcon } from "./ui/BrandIcons";
import { StatPill } from "./ui/StatPill";
import { Tag } from "./ui/Tag";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  delay?: number;
  featuredLayout?: boolean;
}

export function ProjectCard({
  project,
  onOpen,
  delay = 0,
  featuredLayout = false,
}: ProjectCardProps) {
  const hasGithub = project.github.trim().length > 0;
  const hasDemo = project.demo.trim().length > 0;
  const maxVisibleStack = featuredLayout ? 6 : 5;
  const visibleStack = project.stack.slice(0, maxVisibleStack);
  const extraStackCount = project.stack.length - visibleStack.length;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: "easeOut" }}
      className={`glass-card group hover:border-border-strong flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 ${
        featuredLayout ? "ring-accent/20 ring-1 sm:p-7" : "sm:p-6"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-accent-text font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase">
          {project.index} · {project.category}
        </span>
        <div className="flex items-center gap-1.5">
          {project.featured ? <Tag tone="teal">Flagship</Tag> : null}
          {project.category === "Client Work" && !project.featured ? (
            <Tag tone="accent">Shipped</Tag>
          ) : null}
        </div>
      </div>

      <h3
        className={`text-ink group-hover:text-accent-text mt-3.5 font-serif leading-[1.06] tracking-[-0.015em] transition-colors ${
          featuredLayout ? "text-3xl sm:text-[34px]" : "text-2xl sm:text-[27px]"
        }`}
      >
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="cursor-pointer rounded text-left"
        >
          {project.title}
        </button>
      </h3>

      {project.timeline ? (
        <p className="text-muted mt-1.5 font-mono text-[10px] tracking-[0.14em] uppercase">
          {project.typeLabel} · {project.timeline}
        </p>
      ) : (
        <p className="text-muted mt-1.5 font-mono text-[10px] tracking-[0.14em] uppercase">
          {project.typeLabel}
        </p>
      )}

      <p className="text-muted mt-3 text-[14.5px] leading-relaxed">{project.oneLiner}</p>

      {/* Prominent Headline Metrics */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.headlineMetrics.slice(0, featuredLayout ? 4 : 3).map((metric, idx) => (
          <StatPill
            key={metric}
            tone={idx === 0 ? "accent" : idx === 1 ? "teal" : "ink"}
            className="px-2.5 py-0.5 text-[10.5px]"
          >
            {metric}
          </StatPill>
        ))}
      </div>

      {/* Stack tags */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {visibleStack.map((tech) => (
          <Tag key={tech} className="text-[9.5px] tracking-[0.08em]">
            {tech}
          </Tag>
        ))}
        {extraStackCount > 0 ? (
          <Tag className="text-[9.5px] tracking-[0.08em]">+{extraStackCount}</Tag>
        ) : null}
      </div>

      {/* Actions */}
      <div className="mt-auto pt-5">
        <div className="border-border flex flex-wrap items-center gap-2 border-t pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {hasGithub ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border-strong bg-surface text-ink hover:border-accent hover:text-accent-text inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors"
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
              className="border-accent/35 bg-accent-soft text-accent-text hover:bg-accent hover:text-accent-ink inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors"
            >
              <span>Live Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
