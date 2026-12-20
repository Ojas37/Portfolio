"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Download, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export interface CertificateProof {
  title: string;
  issuer: string;
  proofUrl: string;
  previewSrc?: string;
  verifyUrl?: string;
  date?: string;
}

interface CertificateLightboxProps {
  certificate: CertificateProof | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function CertificateLightbox({ certificate, onClose }: CertificateLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!certificate) return;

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
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-lightbox-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#14110e]/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="border-border bg-surface-solid relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            {/* Header */}
            <div className="border-border flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-accent-text truncate font-mono text-[10px] font-medium tracking-[0.18em] uppercase">
                  {certificate.issuer}
                  {certificate.date ? ` · ${certificate.date}` : ""}
                </p>
                <h3
                  id="certificate-lightbox-title"
                  className="text-ink mt-1 font-serif text-xl leading-tight tracking-[-0.01em] sm:text-2xl"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="border-border bg-surface text-ink hover:border-border-strong inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Preview Body */}
            <div className="bg-bg-alt/60 flex min-h-0 flex-1 items-center justify-center overflow-auto p-3 sm:p-5">
              {certificate.previewSrc ? (
                <Image
                  src={certificate.previewSrc}
                  alt={`Certificate: ${certificate.title}`}
                  width={1400}
                  height={990}
                  unoptimized
                  className="border-border max-h-[60dvh] w-auto max-w-full rounded-xl border bg-white object-contain shadow-sm"
                />
              ) : (
                <div className="text-muted py-12 text-center text-sm">
                  Preview unavailable. Use the buttons below to open or download the original PDF.
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="border-border flex flex-wrap items-center justify-between gap-2.5 border-t px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={certificate.proofUrl}
                  download
                  className="bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex h-9 items-center gap-1.5 rounded-full px-4 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={certificate.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-border-strong bg-surface-strong text-ink hover:border-accent hover:text-accent-text inline-flex h-9 items-center gap-1.5 rounded-full border px-4 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open original</span>
                </a>
              </div>

              {certificate.verifyUrl ? (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-accent-2/30 bg-accent-2-soft text-accent-2-text hover:border-accent-2 inline-flex h-9 items-center gap-1 rounded-full border px-4 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors"
                >
                  <span>Verify issuer</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
