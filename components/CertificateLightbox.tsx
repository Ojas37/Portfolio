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
    const html = document.documentElement;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = html.style.overflow;
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";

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
      document.body.style.overflow = prevBodyOverflow;
      html.style.overflow = prevHtmlOverflow;
      previousFocusRef.current?.focus();
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6"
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
            className="absolute inset-0 bg-[#14110e]/70"
            aria-hidden="true"
          />

          {/* Full-screen on mobile, framed modal on sm+ */}
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-border bg-surface-solid relative z-10 flex h-[100dvh] w-full max-w-4xl flex-col overflow-hidden rounded-none border-0 sm:h-auto sm:max-h-[92dvh] sm:rounded-3xl sm:border"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            {/* Sticky Header inside top safe area */}
            <div
              className="border-border flex items-start justify-between gap-3 border-b px-4 py-3 sm:px-6 sm:py-4"
              style={{
                paddingTop: "max(0.75rem, env(safe-area-inset-top))",
                paddingLeft: "max(1rem, env(safe-area-inset-left))",
                paddingRight: "max(1rem, env(safe-area-inset-right))",
              }}
            >
              <div className="min-w-0">
                <p className="text-accent-text truncate font-mono text-[10px] font-medium tracking-[0.16em] uppercase">
                  {certificate.issuer}
                  {certificate.date ? ` · ${certificate.date}` : ""}
                </p>
                <h3
                  id="certificate-lightbox-title"
                  className="text-ink mt-1 font-serif text-xl leading-tight tracking-[-0.01em] break-words sm:text-2xl"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="tap-feedback border-border bg-surface text-ink hover:border-border-strong inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Pinch-zoom-friendly vertical-scroll Preview Body */}
            <div
              className="bg-bg-alt/60 flex min-h-0 flex-1 touch-auto justify-center overflow-auto overscroll-contain p-3 sm:p-5"
              style={{
                paddingLeft: "max(0.75rem, env(safe-area-inset-left))",
                paddingRight: "max(0.75rem, env(safe-area-inset-right))",
              }}
            >
              {certificate.previewSrc ? (
                <Image
                  src={certificate.previewSrc}
                  alt={`Certificate: ${certificate.title}`}
                  width={1400}
                  height={990}
                  unoptimized
                  className="border-border my-auto h-auto w-full max-w-full rounded-xl border bg-white object-contain shadow-sm sm:max-h-[62dvh] sm:w-auto"
                />
              ) : (
                <div className="text-muted py-12 text-center text-sm">
                  Preview unavailable. Use the buttons below to open or download the original PDF.
                </div>
              )}
            </div>

            {/* Sticky Bottom Bar inside home-indicator safe area */}
            <div
              className="border-border bg-surface-solid border-t px-4 py-3 sm:px-6 sm:py-3.5"
              style={{
                paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
                paddingLeft: "max(1rem, env(safe-area-inset-left))",
                paddingRight: "max(1rem, env(safe-area-inset-right))",
              }}
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={certificate.proofUrl}
                    download
                    className="tap-feedback bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors sm:w-auto"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>

                  <a
                    href={certificate.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-feedback border-border-strong bg-surface-strong text-ink hover:border-accent hover:text-accent-text inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border px-5 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors sm:w-auto"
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
                    className="tap-feedback border-accent-2/30 bg-accent-2-soft text-accent-2-text hover:border-accent-2 inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-full border px-5 font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors sm:w-auto"
                  >
                    <span>Verify issuer</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
