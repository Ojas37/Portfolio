"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FileText, Menu, Search, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenAI?: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function Navbar({ onOpenCommandPalette, onOpenAI }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const closeDrawer = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y < 220) {
        setActiveId("");
      }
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
        if (window.scrollY < 220) {
          setActiveId("");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.45],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Full-height drawer scroll lock, focus trap, Esc, and hashchange close
  useEffect(() => {
    if (!mobileOpen) return;

    const html = document.documentElement;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = html.style.overflow;
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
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

    const onHashChange = () => {
      closeDrawer();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);

    const triggerEl = menuBtnRef.current;
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
      document.body.style.overflow = prevBodyOverflow;
      html.style.overflow = prevHtmlOverflow;
      triggerEl?.focus();
    };
  }, [mobileOpen, closeDrawer]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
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
          className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] sm:gap-4 sm:px-8"
        >
          {/* Left: Monogram */}
          <a
            href="#top"
            aria-label="Ojas Neve — Back to top"
            className="text-ink hover:text-accent inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-start font-serif text-[26px] leading-none tracking-[-0.04em] transition-colors"
          >
            <span aria-hidden="true">
              O<em className="text-accent italic">N</em>
            </span>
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
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="bg-accent absolute right-0 -bottom-1 left-0 mx-auto h-1 w-1 rounded-full"
                        aria-hidden="true"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right cluster */}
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
              <span className="hide-on-touch tracking-[0.08em]">⌘K</span>
            </button>

            {/* Hidden on ultra-narrow phones (<640px) so header never crowds; lives inside drawer */}
            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-feedback bg-accent-btn text-accent-ink hover:bg-accent-text hidden h-10 items-center rounded-full px-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors sm:inline-flex md:h-9"
              style={{ boxShadow: "var(--shadow-accent)" }}
            >
              RÉSUMÉ
            </a>

            <ThemeToggle />

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="tap-feedback border-border bg-surface text-ink hover:border-border-strong inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-height mobile drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <div
            className="fixed inset-0 z-50 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeDrawer}
              className="absolute inset-0 bg-[#14110e]/55"
              aria-hidden="true"
            />

            <motion.div
              ref={drawerRef}
              id="mobile-nav-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              className="border-border bg-surface-solid relative ml-auto flex h-[100dvh] w-[min(100vw,22rem)] flex-col border-l"
              style={{
                paddingTop: "max(1rem, env(safe-area-inset-top))",
                paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))",
                paddingLeft: "max(1.25rem, env(safe-area-inset-left))",
                paddingRight: "max(1.25rem, env(safe-area-inset-right))",
              }}
            >
              {/* Drawer header */}
              <div className="border-border flex items-center justify-between border-b pb-4">
                <a
                  href="#top"
                  onClick={closeDrawer}
                  className="text-ink inline-flex min-h-[44px] items-center font-serif text-[28px] leading-none tracking-[-0.04em]"
                  aria-label="Ojas Neve — Back to top"
                >
                  <span aria-hidden="true">
                    O<em className="text-accent italic">N</em>
                  </span>
                </a>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="tap-feedback border-border bg-surface text-ink inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer links */}
              <div className="mt-4 flex flex-1 flex-col gap-2 overflow-y-auto overscroll-contain">
                {siteConfig.navLinks.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={closeDrawer}
                      className={`tap-feedback flex min-h-[52px] items-center justify-between rounded-2xl px-4 font-mono text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                        isActive ? "bg-accent-soft text-accent-text" : "text-ink hover:bg-surface"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span className="bg-accent h-2 w-2 rounded-full" aria-hidden="true" />
                      ) : null}
                    </a>
                  );
                })}

                <div className="border-border mt-4 flex flex-col gap-2.5 border-t pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      onOpenCommandPalette();
                    }}
                    className="tap-feedback border-border bg-surface text-ink inline-flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-2xl border px-4 font-mono text-xs tracking-[0.16em] uppercase transition-colors"
                  >
                    <span>Search</span>
                    <Search className="text-muted h-4 w-4" aria-hidden="true" />
                  </button>

                  {siteConfig.features.enableAI && onOpenAI ? (
                    <button
                      type="button"
                      onClick={() => {
                        closeDrawer();
                        onOpenAI();
                      }}
                      className="tap-feedback border-accent/40 bg-accent-soft text-accent-text inline-flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-2xl border px-4 font-mono text-xs font-semibold tracking-[0.16em] uppercase"
                    >
                      <span>AI Assistant</span>
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}

                  <ThemeToggle showLabel />
                </div>
              </div>

              {/* Drawer bottom primary CTA */}
              <div className="border-border mt-4 border-t pt-4">
                <a
                  href={siteConfig.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeDrawer}
                  className="tap-feedback bg-accent-btn text-accent-ink hover:bg-accent-text inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full font-mono text-xs font-semibold tracking-[0.18em] uppercase transition-colors"
                  style={{ boxShadow: "var(--shadow-accent)" }}
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View Résumé</span>
                </a>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
