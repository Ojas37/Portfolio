"use client";

import { ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./ui/BrandIcons";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export function Contact() {
  return (
    <Section id="connect" alt>
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading
          eyebrow={siteConfig.contact.eyebrow}
          headingBefore={siteConfig.contact.headingBefore}
          headingItalic={siteConfig.contact.headingItalic}
          description={siteConfig.contact.pitch}
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="glass-card rounded-3xl px-5 py-7 sm:px-10 sm:py-10"
        >
          {/* Primary email CTA: full-width on mobile, wraps cleanly without overflow */}
          <a
            href={`mailto:${siteConfig.email}`}
            className="tap-feedback bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[13px] font-medium transition-colors sm:w-auto sm:gap-3 sm:px-7 sm:text-sm"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="break-all">{siteConfig.email}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          {/* Aligned secondary links: >=44px tap targets, >=8px gaps */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 min-[420px]:flex min-[420px]:flex-wrap min-[420px]:items-center min-[420px]:justify-center sm:mt-6 sm:gap-3">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-feedback border-border-strong bg-surface-strong text-ink hover:border-accent hover:text-accent-text inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-feedback border-border-strong bg-surface-strong text-ink hover:border-accent hover:text-accent-text inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-feedback bg-accent-btn text-accent-ink hover:bg-accent inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors"
              style={{ boxShadow: "var(--shadow-accent)" }}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Résumé</span>
            </a>
          </div>

          {/* Location & response note */}
          <div className="border-border text-muted mt-6 flex flex-col items-center justify-center gap-2 border-t pt-5 font-mono text-[10.5px] tracking-[0.14em] uppercase sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-x-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="text-accent h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </span>
            <span className="text-border-strong hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="bg-accent-2 h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true" />
              <span>Open to AI/ML internships & full-time roles</span>
            </span>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
