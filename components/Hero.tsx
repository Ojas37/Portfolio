"use client";

import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

interface HeroProps {
  onSelectProjectSlug: (slug: string) => void;
}

const statToneClasses = {
  ink: "text-ink",
  accent: "text-accent",
  teal: "text-accent-2",
} as const;

export function Hero({ onSelectProjectSlug }: HeroProps) {
  const { hero, features, links } = siteConfig;

  const handleFeaturedClick = () => {
    const workSection = document.getElementById("work");
    workSection?.scrollIntoView({ behavior: "smooth" });
    onSelectProjectSlug(hero.featuredProjectSlug);
  };

  return (
    <section
      id="top"
      className="bg-bg relative overflow-x-clip pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Eyebrow */}
            <p className="text-accent-text mb-6 inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.2em] uppercase">
              <span className="relative inline-flex h-2 w-2" aria-hidden="true">
                <span className="bg-accent-2 absolute inline-flex h-full w-full rounded-full opacity-75 motion-safe:animate-ping" />
                <span className="bg-accent-2 relative inline-flex h-2 w-2 rounded-full" />
              </span>
              <span>{hero.eyebrow}</span>
            </p>

            {/* Name: two lines, huge serif */}
            <h1 className="text-ink font-serif text-[clamp(4.25rem,11vw,7.5rem)] leading-[0.88] tracking-[-0.03em]">
              <span className="block">{siteConfig.firstName}</span>
              <em className="text-accent block italic">{siteConfig.lastName}</em>
            </h1>

            {/* Subheadline */}
            <p className="text-ink mt-7 max-w-xl text-xl leading-snug font-medium tracking-[-0.015em] sm:text-2xl lg:text-[26px]">
              {hero.subheadlineBefore}
              <em className="text-accent font-serif text-[1.18em] font-normal italic">
                {hero.subheadlineHighlight}
              </em>
              {hero.subheadlineAfter}
            </p>

            {/* Supporting paragraph with bold ink metrics and one accent phrase */}
            <p className="text-muted mt-5 max-w-xl text-[15px] leading-relaxed sm:text-base">
              From embeddings to vector indexes to guardrails,{" "}
              <span className="text-accent-text font-medium">I own the pipeline end-to-end</span>:{" "}
              <strong className="text-ink font-semibold">~300K chunks</strong> indexed,{" "}
              <strong className="text-ink font-semibold">32 ms P50</strong> filtered search,{" "}
              <strong className="text-ink font-semibold">70%</strong> faster business workflows.
              AI/ML undergrad at SIES GST · Winner, ConnectBlue Hackathon 2026.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-medium transition-colors"
              >
                View résumé
              </a>
              <a
                href="#work"
                className="border-border-strong bg-surface text-ink hover:border-accent hover:text-accent-text inline-flex h-12 items-center justify-center gap-2 rounded-full border px-6 text-sm font-medium transition-colors"
              >
                <span>Explore the work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Featured project row */}
            <div className="mt-7">
              <button
                type="button"
                onClick={handleFeaturedClick}
                className="group text-muted hover:text-ink inline-flex cursor-pointer items-center gap-3 text-left text-sm transition-colors"
              >
                <span className="bg-accent text-accent-ink inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                </span>
                <span className="group-hover:decoration-accent underline decoration-transparent underline-offset-4 transition-colors">
                  {hero.featuredLineLabel}
                </span>
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Portrait + floating glass cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[440px] px-2 pt-8 pb-20 sm:px-6 lg:col-span-5 lg:max-w-none lg:px-8 lg:pt-8 lg:pb-16"
          >
            {/* Soft warm radial glow */}
            <div
              aria-hidden="true"
              className="hero-glow pointer-events-none absolute -inset-10 rounded-full blur-2xl"
            />

            {/* Portrait frame */}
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
                    className="object-cover object-[50%_58%]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1c1713]/25 via-transparent to-transparent"
                  />
                </>
              ) : (
                <div className="hero-glow from-bg-alt via-surface-solid to-bg flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-8 text-center">
                  <div className="border-border-strong bg-surface/80 flex h-28 w-28 items-center justify-center rounded-full border backdrop-blur-sm">
                    <span className="text-ink font-serif text-5xl tracking-[-0.04em]">
                      O<em className="text-accent italic">N</em>
                    </span>
                  </div>
                  <p className="text-ink mt-6 font-serif text-2xl tracking-[-0.01em]">
                    Ojas <em className="text-accent italic">Neve</em>
                  </p>
                  <p className="text-muted mt-2 font-mono text-[10px] tracking-[0.2em] uppercase">
                    Navi Mumbai · India
                  </p>
                  {/* TODO: Add /public/ojas.jpg and flip siteConfig.features.hasPortrait to true */}
                  <p className="border-border bg-surface text-muted mt-5 rounded-full border px-3 py-1 font-mono text-[9px] tracking-[0.14em] uppercase">
                    Add /public/ojas.jpg to display portrait
                  </p>
                </div>
              )}
            </div>

            {/* Floating glass card 1: Top-right status */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-floating absolute top-0 right-0 z-10 max-w-[230px] rounded-2xl px-4 py-3 sm:-right-2 lg:-right-4"
            >
              <div className="flex items-center gap-2">
                <span className="relative inline-flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="bg-accent-2 absolute inline-flex h-full w-full rounded-full opacity-75 motion-safe:animate-ping" />
                  <span className="bg-accent-2 relative inline-flex h-2 w-2 rounded-full" />
                </span>
                <p className="text-ink text-xs font-semibold">{hero.statusCard.title}</p>
              </div>
              <p className="text-muted mt-1 font-mono text-[9px] leading-snug tracking-[0.14em] uppercase">
                {hero.statusCard.caption}
              </p>
            </motion.div>

            {/* Floating glass card 2: Left metric with SVG squiggle underline */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 6.2, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
              className="glass-floating absolute top-[52%] left-0 z-10 rounded-2xl px-4 py-3.5 sm:-left-4 lg:-left-6"
            >
              <p className="text-muted font-mono text-[9px] tracking-[0.15em] uppercase">
                {hero.leftCard.caption}
              </p>
              <div className="relative mt-1 inline-block">
                <p className="text-ink font-serif text-4xl leading-none tracking-[-0.02em]">
                  {hero.leftCard.value}
                </p>
                <svg
                  viewBox="0 0 112 10"
                  fill="none"
                  aria-hidden="true"
                  className="text-accent mt-0.5 h-2.5 w-full"
                >
                  <path
                    d="M2 7C18 2.2 35 8.8 54 4.5C72 0.8 90 8 110 3.5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Floating glass card 3: Bottom 3-stat card */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6.8, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
              className="glass-floating absolute right-2 bottom-2 left-2 z-10 rounded-2xl px-4 py-3.5 sm:right-3 sm:bottom-0 sm:left-3 lg:-right-2 lg:-left-2"
            >
              <p className="text-muted border-border border-b pb-2 font-mono text-[9px] tracking-[0.16em] uppercase">
                {hero.statsCard.header}
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2 sm:gap-3">
                {hero.statsCard.items.map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <p
                      className={`font-serif text-2xl leading-none tracking-[-0.02em] sm:text-[28px] ${statToneClasses[stat.tone]}`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-muted mt-1.5 font-mono text-[8.5px] leading-tight tracking-[0.1em] uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom scroll cue */}
        <div className="mt-10 flex flex-col items-center gap-2.5 sm:mt-14">
          <a
            href="#about"
            className="text-muted hover:text-accent-text font-mono text-[10px] tracking-[0.26em] uppercase transition-colors"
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
