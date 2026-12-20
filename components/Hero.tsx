"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

const statToneClasses = {
  ink: "text-ink",
  accent: "text-accent",
  teal: "text-accent-2",
} as const;

export function Hero() {
  const { hero, features, links } = siteConfig;

  return (
    <section
      id="top"
      className="bg-bg relative overflow-x-clip pt-8 pb-10 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-6xl pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="min-w-0 lg:col-span-7"
          >
            {/* Eyebrow */}
            <p className="text-accent-text mb-5 inline-flex items-center gap-2.5 font-mono text-[10.5px] leading-snug font-medium tracking-[0.16em] uppercase sm:mb-6 sm:text-[11px] sm:tracking-[0.2em]">
              <span className="relative inline-flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="bg-accent-2 absolute inline-flex h-full w-full rounded-full opacity-75 motion-safe:animate-ping" />
                <span className="bg-accent-2 relative inline-flex h-2 w-2 rounded-full" />
              </span>
              <span>{hero.eyebrow}</span>
            </p>

            {/* Name: fluid serif — wraps cleanly if needed on 320px, single line on sm+ */}
            <h1 className="text-ink font-serif text-[clamp(2.9rem,12vw,6.5rem)] leading-[0.95] tracking-[-0.03em] sm:whitespace-nowrap">
              {siteConfig.firstName} <em className="text-accent italic">{siteConfig.lastName}</em>
            </h1>

            {/* Subheadline */}
            <p className="text-ink mt-6 max-w-xl text-lg leading-snug font-medium tracking-[-0.015em] sm:mt-7 sm:text-2xl lg:text-[26px]">
              {hero.subheadlineBefore}
              <em className="text-accent-text font-serif text-[1.18em] font-normal italic">
                {hero.subheadlineHighlight}
              </em>
              {hero.subheadlineAfter}
            </p>

            {/* Supporting paragraph with bold ink metrics and one accent phrase */}
            <p className="text-muted mt-4 max-w-xl text-[14.5px] leading-relaxed sm:mt-5 sm:text-base">
              From embeddings to vector indexes to guardrails,{" "}
              <span className="text-accent-text font-medium">I own the pipeline end-to-end</span>:{" "}
              <strong className="text-ink font-semibold">~300K chunks</strong> indexed,{" "}
              <strong className="text-ink font-semibold">32 ms P50</strong> filtered search,{" "}
              <strong className="text-ink font-semibold">70%</strong> faster business workflows.
              AI/ML undergrad at SIES GST · Winner, ConnectBlue Hackathon 2026.
            </p>

            {/* CTA Buttons: full-width stacked under 480px */}
            <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center sm:mt-8">
              <a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="tap-feedback bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex h-12 w-full items-center justify-center rounded-full px-7 text-sm font-medium transition-colors min-[480px]:w-auto"
              >
                View résumé
              </a>
              <a
                href="#work"
                className="tap-feedback border-border-strong bg-surface text-ink hover:border-accent hover:text-accent-text inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border px-6 text-sm font-medium transition-colors min-[480px]:w-auto"
              >
                <span>Explore the work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Portrait + floating glass cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: "easeOut" }}
            className="relative mx-auto w-[min(90vw,420px)] max-w-full pt-5 min-[480px]:px-4 min-[480px]:pt-8 min-[480px]:pb-16 sm:px-6 lg:col-span-5 lg:w-full lg:max-w-none lg:px-8 lg:pt-8 lg:pb-16"
          >
            {/* Soft warm radial glow (clipped safely inside parent bounds) */}
            <div
              aria-hidden="true"
              className="hero-glow pointer-events-none absolute -inset-4 rounded-full blur-2xl sm:-inset-8"
            />

            {/* Portrait frame + edge-overlapping top/left cards */}
            <div className="relative">
              <div
                className="border-border bg-surface-solid relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                {features.hasPortrait ? (
                  <>
                    <Image
                      src={features.portraitSrc}
                      alt={features.portraitAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 420px"
                      className="object-cover object-[50%_58%] transition-[filter] duration-300 dark:brightness-[0.92] dark:contrast-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1c1713]/25 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <div className="hero-glow from-bg-alt via-surface-solid to-bg flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-8 text-center">
                    <div className="border-border-strong bg-surface/80 flex h-28 w-28 items-center justify-center rounded-full border">
                      <span className="text-ink font-serif text-5xl tracking-[-0.04em]">
                        O<em className="text-accent italic">N</em>
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating glass card 1: Top-right status (above head / over upper ceiling) */}
              <div className="glass-floating animate-hero-float-a absolute -top-5 right-1 z-10 max-w-[176px] rounded-2xl px-3 py-2 min-[480px]:-top-7 min-[480px]:-right-2 min-[480px]:max-w-[220px] sm:-right-4 sm:px-4 sm:py-3 lg:-right-6">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="relative inline-flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="bg-accent-2 absolute inline-flex h-full w-full rounded-full opacity-75 motion-safe:animate-ping" />
                    <span className="bg-accent-2 relative inline-flex h-2 w-2 rounded-full" />
                  </span>
                  <p className="text-ink text-[11px] leading-tight font-semibold sm:text-xs">
                    {hero.statusCard.title}
                  </p>
                </div>
                <p className="text-muted mt-1 font-mono text-[8px] leading-snug tracking-[0.12em] uppercase sm:text-[9px] sm:tracking-[0.14em]">
                  {hero.statusCard.caption}
                </p>
              </div>

              {/* Floating glass card 2: Left metric with SVG squiggle underline */}
              <div className="glass-floating animate-hero-float-b absolute bottom-3 left-1 z-10 max-w-[162px] rounded-2xl px-3 py-2 min-[480px]:top-[52%] min-[480px]:bottom-auto min-[480px]:-left-3 min-[480px]:max-w-none sm:-left-6 sm:px-4 sm:py-3.5 lg:-left-8">
                <p className="text-muted font-mono text-[8px] leading-tight tracking-[0.12em] uppercase sm:text-[9px] sm:tracking-[0.15em]">
                  {hero.leftCard.caption}
                </p>
                <div className="relative mt-0.5 inline-block sm:mt-1">
                  <p className="text-ink font-serif text-2xl leading-none tracking-[-0.02em] sm:text-4xl">
                    {hero.leftCard.value}
                  </p>
                  <svg
                    viewBox="0 0 112 10"
                    fill="none"
                    aria-hidden="true"
                    className="text-accent mt-0.5 h-2 w-full sm:h-2.5"
                  >
                    <path
                      d="M2 7C18 2.2 35 8.8 54 4.5C72 0.8 90 8 110 3.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Card 3: In-flow BELOW portrait on narrow phones (<480px), overlapping lower edge on >=480px */}
            <div className="glass-floating animate-hero-float-a relative z-10 mt-3 rounded-2xl px-3.5 py-3 min-[480px]:absolute min-[480px]:right-2 min-[480px]:bottom-0 min-[480px]:left-2 min-[480px]:mt-0 sm:px-4 sm:py-3.5 lg:right-2 lg:left-2">
              <p className="text-muted border-border border-b pb-2 font-mono text-[8.5px] tracking-[0.15em] uppercase sm:text-[9px] sm:tracking-[0.16em]">
                {hero.statsCard.header}
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2 sm:gap-3">
                {hero.statsCard.items.map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <p
                      className={`font-serif text-[22px] leading-none tracking-[-0.02em] sm:text-[28px] ${statToneClasses[stat.tone]}`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-muted mt-1.5 font-mono text-[8px] leading-tight tracking-[0.08em] uppercase sm:text-[8.5px] sm:tracking-[0.1em]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom scroll cue (hidden on short screens <700px height) */}
        <div className="hide-on-short mt-10 flex flex-col items-center gap-2.5 sm:mt-14">
          <a
            href="#about"
            className="text-muted hover:text-accent-text inline-flex min-h-[44px] items-center font-mono text-[10px] tracking-[0.26em] uppercase transition-colors"
          >
            THE JOURNEY
          </a>
          <div className="bg-border relative h-11 w-px overflow-hidden" aria-hidden="true">
            <span className="animate-scroll-line via-accent to-accent absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
