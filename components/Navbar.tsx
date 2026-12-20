"use client";

import { useEffect, useState } from "react";
import { Menu, Search, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenAI?: () => void;
}

export function Navbar({ onOpenCommandPalette, onOpenAI }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("work");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = siteConfig.navLinks.map((link) => link.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? "border-border border-b" : "border-b border-transparent"
      }`}
      style={{
        backgroundColor: "var(--nav-bg)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        {/* Left: Monogram */}
        <a
          href="#top"
          aria-label="Ojas Neve — Back to top"
          className="text-ink hover:text-accent inline-flex shrink-0 items-center font-serif text-[26px] leading-none tracking-[-0.04em] transition-colors"
        >
          <span>O</span>
          <em className="text-accent italic">N</em>
        </a>

        {/* Center: Anchor links (desktop) */}
        <ul className="hidden items-center gap-7 md:flex">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 font-mono text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="bg-accent absolute right-0 -bottom-1 left-0 mx-auto h-1 w-1 rounded-full"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right cluster (desktop + persistent mobile actions) */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {siteConfig.features.enableAI && onOpenAI ? (
            <button
              type="button"
              onClick={onOpenAI}
              className="border-accent/40 bg-surface text-accent-text hover:bg-accent-soft hidden cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors md:inline-flex"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>AI</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="border-border bg-surface text-muted hover:border-border-strong hover:text-ink hidden h-9 cursor-pointer items-center gap-2 rounded-full border px-3 font-mono text-[11px] transition-colors md:inline-flex"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tracking-[0.08em]">⌘K</span>
          </button>

          <a
            href={siteConfig.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent-btn text-accent-ink hover:bg-accent-text inline-flex h-9 items-center rounded-full px-3.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors sm:px-4"
            style={{ boxShadow: "var(--shadow-accent)" }}
          >
            RÉSUMÉ
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="border-border bg-surface text-ink hover:border-border-strong inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition-colors md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="border-border bg-surface-solid overflow-hidden border-t md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
              {siteConfig.navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 font-mono text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                      isActive ? "bg-accent-soft text-accent-text" : "text-ink hover:bg-surface"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="bg-accent h-1.5 w-1.5 rounded-full" aria-hidden="true" />
                    ) : null}
                  </a>
                );
              })}

              <div className="border-border mt-2 flex items-center gap-2 border-t pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="border-border bg-surface text-muted hover:text-ink inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border px-4 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors"
                >
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Search</span>
                </button>
                {siteConfig.features.enableAI && onOpenAI ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAI();
                    }}
                    className="border-accent/40 bg-accent-soft text-accent-text inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-4 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>AI</span>
                  </button>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
