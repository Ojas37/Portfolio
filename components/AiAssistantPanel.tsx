"use client";

import { useEffect } from "react";
import { Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface AiAssistantPanelProps {
  open: boolean;
  onClose: () => void;
}

const STARTER_PROMPTS = [
  "Summarize Ojas's RAG latency benchmarks",
  "What did Ojas build at Subtle Startups?",
  "Which vector databases and embeddings does he use?",
];

/**
 * UI-only shell for the optional portfolio Q&A assistant.
 * Hidden while siteConfig.features.enableAI is false.
 * Backend route handler should only be wired once approved.
 */
export function AiAssistantPanel({ open, onClose }: AiAssistantPanelProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio AI assistant"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#14110e]/40 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="border-border bg-surface-solid relative z-10 flex h-full w-full max-w-md flex-col border-l p-6"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <div className="border-border flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="text-accent h-4 w-4" aria-hidden="true" />
                <h2 className="text-ink font-serif text-2xl">
                  Ask about <em className="text-accent italic">Ojas</em>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI assistant"
                className="border-border bg-surface text-ink inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-5">
              <p className="text-muted text-sm leading-relaxed">
                This panel is ready to be grounded strictly in Ojas&apos;s portfolio data files. No
                LLM backend is wired yet.
              </p>
              <div className="mt-5 space-y-2">
                <p className="text-muted font-mono text-[10px] tracking-[0.18em] uppercase">
                  Planned starter questions
                </p>
                {STARTER_PROMPTS.map((prompt) => (
                  <div
                    key={prompt}
                    className="border-border bg-surface text-ink rounded-2xl border px-4 py-2.5 text-sm"
                  >
                    {prompt}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-border border-t pt-4">
              <input
                type="text"
                disabled
                placeholder="Backend not enabled yet"
                className="border-border bg-surface text-muted h-11 w-full rounded-full border px-4 text-sm opacity-70"
              />
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
