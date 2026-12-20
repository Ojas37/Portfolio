"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Info, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { GitHubIcon } from "./ui/BrandIcons";
import { StatPill } from "./ui/StatPill";
import { Tag } from "./ui/Tag";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const hasGithub = project ? project.github.trim().length > 0 : false;
  const hasDemo = project ? project.demo.trim().length > 0 : false;

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#14110e]/55 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="border-border bg-surface-solid relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border p-6 sm:p-8"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-accent-text font-mono text-[11px] font-medium tracking-[0.18em] uppercase">
                  PROJECT {project.index} · {project.category}
                </p>
                <p className="text-muted mt-1 font-mono text-[10px] tracking-[0.14em] uppercase">
                  {project.typeLabel}
                  {project.timeline ? ` · ${project.timeline}` : ""}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="border-border bg-surface text-ink hover:border-border-strong inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <h3
              id="project-modal-title"
              className="text-ink mt-4 font-serif text-3xl leading-[1.05] tracking-[-0.02em] sm:text-4xl"
            >
              {project.title}
            </h3>

            <p className="text-muted mt-3 text-[15px] leading-relaxed">{project.oneLiner}</p>

            {/* Headline metrics */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.headlineMetrics.map((metric, idx) => (
                <StatPill key={metric} tone={idx === 0 ? "accent" : idx === 1 ? "teal" : "ink"}>
                  {metric}
                </StatPill>
              ))}
            </div>

            {/* Architecture & results */}
            <div className="border-border mt-6 border-t pt-6">
              <h4 className="text-ink mb-3.5 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase">
                Architecture & measured results
              </h4>
              <ul className="space-y-3">
                {project.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="text-muted flex gap-3 text-sm leading-relaxed sm:text-[15px]"
                  >
                    <span
                      className="bg-accent mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Solutions */}
            {project.challenges && project.challenges.length > 0 ? (
              <div className="border-border mt-6 border-t pt-5">
                <h4 className="text-ink mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase">
                  Challenges & solutions
                </h4>
                <ul className="space-y-2.5">
                  {project.challenges.map((challenge) => (
                    <li key={challenge} className="text-muted flex gap-3 text-sm leading-relaxed">
                      <span
                        className="bg-accent-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        aria-hidden="true"
                      />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Verification / transparency note */}
            {project.note ? (
              <div className="border-border bg-bg-alt/70 text-muted mt-6 flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs leading-relaxed">
                <Info
                  className="text-accent-2-text mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{project.note}</span>
              </div>
            ) : null}

            {/* Stack */}
            <div className="border-border mt-6 border-t pt-5">
              <h4 className="text-ink mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase">
                Tech stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </div>

            {/* Links (only shown when non-empty) */}
            {hasGithub || hasDemo ? (
              <div className="border-border mt-6 flex flex-wrap gap-2.5 border-t pt-5">
                {hasGithub ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex h-10 items-center gap-2 rounded-full px-5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>View on GitHub</span>
                  </a>
                ) : null}
                {hasDemo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent-btn text-accent-ink hover:bg-accent inline-flex h-10 items-center gap-2 rounded-full px-5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : (
              <p className="border-border text-muted mt-6 border-t pt-4 font-mono text-[10px] tracking-[0.12em] uppercase">
                Repository link will be published here soon.
              </p>
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
