"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./ui/BrandIcons";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const hasEndpoint = siteConfig.formspreeEndpoint.trim().length > 0;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasEndpoint) {
      setStatus("error");
      setFeedback(
        "The contact form endpoint isn't configured yet. Please email me directly using the button on the left.",
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      setFeedback("Thanks for reaching out—your message has been sent.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Something went wrong sending your message. Please email me directly instead.");
    }
  };

  return (
    <Section id="connect" alt>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Pitch + Direct Links */}
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={siteConfig.contact.eyebrow}
            headingBefore={siteConfig.contact.headingBefore}
            headingItalic={siteConfig.contact.headingItalic}
            description={siteConfig.contact.pitch}
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-3"
          >
            <a
              href={`mailto:${siteConfig.email}`}
              className="bg-ink text-bg hover:bg-accent hover:text-accent-ink inline-flex h-12 w-full items-center justify-between rounded-full px-6 text-sm font-medium transition-colors sm:w-auto sm:gap-5"
            >
              <span className="inline-flex items-center gap-2.5">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card text-ink hover:border-accent hover:text-accent-text inline-flex h-11 items-center gap-2 rounded-full px-5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card text-ink hover:border-accent hover:text-accent-text inline-flex h-11 items-center gap-2 rounded-full px-5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>

            <p className="text-muted flex items-center gap-2 pt-3 font-mono text-[11px] tracking-[0.12em] uppercase">
              <MapPin className="text-accent h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </p>
          </motion.div>
        </div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8" noValidate>
            <div className="mb-6 flex items-center justify-between gap-3">
              <h3 className="text-ink font-serif text-2xl tracking-[-0.01em] sm:text-3xl">
                Send a <em className="text-accent italic">note</em>
              </h3>
              <span className="text-muted font-mono text-[10px] tracking-[0.16em] uppercase">
                {hasEndpoint ? "Direct Inbox" : "Setup Pending"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-muted mb-2 block font-mono text-[10px] font-medium tracking-[0.18em] uppercase"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="border-border bg-surface-strong text-ink placeholder:text-muted/70 focus:border-accent h-11 w-full rounded-2xl border px-4 text-sm transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="text-muted mb-2 block font-mono text-[10px] font-medium tracking-[0.18em] uppercase"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="border-border bg-surface-strong text-ink placeholder:text-muted/70 focus:border-accent h-11 w-full rounded-2xl border px-4 text-sm transition-colors"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="text-muted mb-2 block font-mono text-[10px] font-medium tracking-[0.18em] uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or idea..."
                className="border-border bg-surface-strong text-ink placeholder:text-muted/70 focus:border-accent w-full resize-y rounded-2xl border p-4 text-sm transition-colors"
              />
            </div>

            {!hasEndpoint ? (
              <p className="border-border bg-bg-alt/70 text-muted mt-4 rounded-2xl border px-4 py-3 text-xs leading-relaxed">
                {/* TODO: Set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local or formspreeEndpoint in data/site.ts */}
                Form submissions are paused until a Formspree endpoint is added to{" "}
                <code className="text-ink font-mono">data/site.ts</code>. You can email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-accent-text underline underline-offset-2"
                >
                  {siteConfig.email}
                </a>{" "}
                directly in the meantime.
              </p>
            ) : null}

            {feedback ? (
              <p
                role="status"
                className={`mt-4 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm ${
                  status === "success"
                    ? "bg-accent-2-soft text-accent-2-text"
                    : "bg-accent-soft text-accent-text"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : null}
                <span>{feedback}</span>
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={status === "submitting" || !hasEndpoint}
                className="bg-accent-btn text-accent-ink hover:bg-accent inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-6 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-55"
                style={{ boxShadow: "var(--shadow-accent)" }}
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{status === "submitting" ? "Sending..." : "Send message"}</span>
              </button>
              <span className="text-muted font-mono text-[10px] tracking-[0.12em] uppercase">
                Replies within 24–48h
              </span>
            </div>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
