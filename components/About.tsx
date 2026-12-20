"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export function About() {
  return (
    <Section id="about" alt>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="ABOUT"
            headingBefore="Grounded in "
            headingItalic="evidence"
            headingAfter=", built for production"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-muted text-base leading-[1.75] sm:text-lg"
          >
            {siteConfig.summary}
          </motion.p>

          {/* Credentials strip */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
            className="border-border text-accent-text mt-6 border-l-2 pl-4 font-mono text-[11px] leading-relaxed tracking-[0.05em] break-words"
          >
            {siteConfig.credentialsStrip}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="flex flex-col gap-5 lg:col-span-5 lg:pt-8"
        >
          {/* Quick-fact chips: 1 col at 320px, 2 col at 360px+ */}
          <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
            {siteConfig.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="glass-card card-hover-lift min-w-0 rounded-2xl px-4 py-3.5"
              >
                <p className="text-muted font-mono text-[10px] tracking-[0.18em] uppercase">
                  {fact.label}
                </p>
                <p className="text-ink mt-1 text-sm font-medium break-words">{fact.value}</p>
              </div>
            ))}
          </div>

          {/* Editable "Currently" block */}
          <div className="glass-card rounded-2xl p-5">
            <div className="border-border mb-3.5 flex items-center gap-2 border-b pb-2.5">
              <span className="bg-accent-2 h-2 w-2 rounded-full" aria-hidden="true" />
              <p className="text-ink font-mono text-[10px] font-semibold tracking-[0.2em] uppercase">
                Currently
              </p>
            </div>
            <dl className="space-y-2.5">
              {siteConfig.currently.map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="text-accent-text shrink-0 font-mono text-[10px] font-medium tracking-[0.16em] uppercase sm:w-20 sm:pt-0.5">
                    {item.label}
                  </dt>
                  <dd className="text-muted text-sm">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
