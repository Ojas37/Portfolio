"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Code2, FileText, Moon, Search, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { projects, type Project } from "@/data/projects";
import { siteConfig } from "@/data/site";

interface CommandItem {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  label: string;
  hint?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function CommandPalette({ open, onClose, onSelectProject }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [viewportHeight, setViewportHeight] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    const html = document.documentElement;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = html.style.overflow;
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    // Track visualViewport so mobile soft keyboards never cover search results
    const vv = window.visualViewport;
    const updateHeight = () => {
      if (vv) {
        setViewportHeight(vv.height);
      }
    };
    updateHeight();
    vv?.addEventListener("resize", updateHeight);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      vv?.removeEventListener("resize", updateHeight);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      html.style.overflow = prevHtmlOverflow;
      setViewportHeight(null);
    };
  }, [open, handleClose]);

  const items = useMemo<CommandItem[]>(() => {
    const goTo = (id: string) => {
      handleClose();
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    };

    const sectionItems: CommandItem[] = [
      {
        id: "sec-top",
        group: "Sections",
        label: "Hero / Top",
        hint: "#top",
        action: () => goTo("top"),
      },
      {
        id: "sec-about",
        group: "Sections",
        label: "About",
        hint: "#about",
        action: () => goTo("about"),
      },
      {
        id: "sec-work",
        group: "Sections",
        label: "Selected Work (Projects)",
        hint: "#work",
        action: () => goTo("work"),
      },
      {
        id: "sec-timeline",
        group: "Sections",
        label: "Timeline (Research, Experience & Education)",
        hint: "#timeline",
        action: () => goTo("timeline"),
      },
      {
        id: "sec-skills",
        group: "Sections",
        label: "Skills & Stack",
        hint: "#skills",
        action: () => goTo("skills"),
      },
      {
        id: "sec-achievements",
        group: "Sections",
        label: "Achievements & Certifications",
        hint: "#achievements",
        action: () => goTo("achievements"),
      },
      {
        id: "sec-leadership",
        group: "Sections",
        label: "Leadership & Responsibility",
        hint: "#leadership",
        action: () => goTo("leadership"),
      },
      {
        id: "sec-connect",
        group: "Sections",
        label: "Connect & Contact",
        hint: "#connect",
        action: () => goTo("connect"),
      },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `proj-${project.slug}`,
      group: "Projects",
      label: project.title,
      hint: project.headlineMetrics[0],
      action: () => {
        handleClose();
        onSelectProject(project);
      },
    }));

    const isDark = resolvedTheme === "dark";
    const actionItems: CommandItem[] = [
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Résumé PDF",
        hint: "PDF",
        action: () => {
          handleClose();
          window.open(siteConfig.links.resume, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: isDark ? "Switch to Light Theme" : "Switch to Dark Theme",
        hint: "Theme",
        action: () => {
          setTheme(isDark ? "light" : "dark");
          handleClose();
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Visit GitHub Profile",
        hint: "Ojas37",
        action: () => {
          handleClose();
          window.open(siteConfig.links.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Visit LinkedIn Profile",
        hint: "ojasneve",
        action: () => {
          handleClose();
          window.open(siteConfig.links.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [handleClose, onSelectProject, resolvedTheme, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [items, query]);

  const groups: CommandItem["group"][] = ["Sections", "Projects", "Actions"];

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-0 sm:px-4 sm:pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#14110e]/55"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-border bg-surface-solid relative z-10 flex w-full max-w-lg flex-col overflow-hidden rounded-b-3xl border sm:rounded-3xl"
            style={{
              boxShadow: "var(--shadow-soft)",
              maxHeight: viewportHeight ? `${Math.max(260, viewportHeight - 16)}px` : "90dvh",
              paddingTop: "env(safe-area-inset-top)",
            }}
          >
            {/* 16px input avoids iOS Safari auto-zoom */}
            <div className="border-border flex items-center gap-3 border-b px-4 py-3 sm:px-5 sm:py-3.5">
              <Search className="text-muted h-4 w-4 shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section or project..."
                aria-label="Search commands"
                className="text-ink placeholder:text-muted/70 w-full bg-transparent text-base outline-none focus-visible:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="tap-feedback text-muted hover:text-ink inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl sm:h-8 sm:w-8"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2.5">
              {filtered.length === 0 ? (
                <p className="text-muted py-8 text-center text-sm">No matching results found.</p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="text-muted px-3 pt-2 pb-1.5 font-mono text-[10px] tracking-[0.18em] uppercase">
                        {group}
                      </p>
                      <ul className="space-y-1">
                        {groupItems.map((item) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={item.action}
                              className="tap-feedback text-ink hover:bg-accent-soft hover:text-accent-text flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors"
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                {item.group === "Projects" ? (
                                  <Code2
                                    className="h-3.5 w-3.5 shrink-0 opacity-70"
                                    aria-hidden="true"
                                  />
                                ) : item.id === "act-resume" ? (
                                  <FileText
                                    className="h-3.5 w-3.5 shrink-0 opacity-70"
                                    aria-hidden="true"
                                  />
                                ) : item.id === "act-theme" ? (
                                  resolvedTheme === "dark" ? (
                                    <Sun
                                      className="h-3.5 w-3.5 shrink-0 opacity-70"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Moon
                                      className="h-3.5 w-3.5 shrink-0 opacity-70"
                                      aria-hidden="true"
                                    />
                                  )
                                ) : (
                                  <ArrowRight
                                    className="h-3.5 w-3.5 shrink-0 opacity-70"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="truncate">{item.label}</span>
                              </span>
                              {item.hint ? (
                                <span className="text-muted hidden shrink-0 font-mono text-[10px] tracking-[0.1em] uppercase sm:inline">
                                  {item.hint}
                                </span>
                              ) : null}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>

            <div className="border-border text-muted hide-on-touch flex items-center justify-between border-t px-5 py-2.5 font-mono text-[10px] tracking-[0.14em] uppercase">
              <span>Esc to close</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
