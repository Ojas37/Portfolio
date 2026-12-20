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
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="glass-card rounded-3xl px-6 py-8 sm:px-10 sm:py-10"
        >
          {/* Primary email CTA */}
          <a
            href={`mailto:${siteConfig.email}`}
            className="bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex h-12 max-w-full items-center justify-center gap-3 rounded-full px-7 text-sm font-medium transition-colors"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{siteConfig.email}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          {/* Aligned secondary links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border-strong bg-surface-strong text-ink hover:border-accent hover:text-accent-text inline-flex h-11 items-center gap-2 rounded-full border px-5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border-strong bg-surface-strong text-ink hover:border-accent hover:text-accent-text inline-flex h-11 items-center gap-2 rounded-full border px-5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent-btn text-accent-ink hover:bg-accent inline-flex h-11 items-center gap-2 rounded-full px-5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors"
              style={{ boxShadow: "var(--shadow-accent)" }}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Résumé</span>
            </a>
          </div>

          {/* Location & response note */}
          <div className="border-border text-muted mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t pt-5 font-mono text-[10.5px] tracking-[0.14em] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="text-accent h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </span>
            <span className="text-border-strong hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="bg-accent-2 h-1.5 w-1.5 rounded-full" aria-hidden="true" />
              <span>Open to AI/ML internships & full-time roles</span>
            </span>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
