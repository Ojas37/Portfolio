"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

interface ThemeToggleProps {
  compactDesktop?: boolean;
  showLabel?: boolean;
}

export function ThemeToggle({ compactDesktop = true, showLabel = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const isDark = mounted && resolvedTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        className="tap-feedback border-border bg-surface text-ink hover:border-border-strong inline-flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-2xl border px-4 font-mono text-xs tracking-[0.16em] uppercase transition-colors"
      >
        <span>{mounted ? (isDark ? "Light mode" : "Dark mode") : "Theme"}</span>
        {mounted ? (
          isDark ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )
        ) : (
          <span className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`tap-feedback border-border bg-surface text-ink hover:border-border-strong hover:bg-surface-strong inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
        compactDesktop ? "md:h-9 md:w-9" : ""
      }`}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
