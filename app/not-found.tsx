import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-bg text-ink flex min-h-screen items-center justify-center px-5 py-20 sm:px-8">
      <div className="glass-card mx-auto max-w-lg rounded-3xl px-8 py-12 text-center sm:px-12 sm:py-14">
        <p className="text-accent-text mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.22em] uppercase">
          <span className="bg-accent-2 inline-block h-1.5 w-1.5 rounded-full" aria-hidden="true" />
          <span>404</span>
        </p>

        <h1 className="text-ink font-serif text-5xl leading-[0.96] tracking-[-0.025em] sm:text-6xl">
          Page not <em className="text-accent italic">found</em>
        </h1>

        <p className="text-muted mt-4 text-sm leading-relaxed sm:text-base">
          That URL doesn&apos;t exist on this portfolio. Head back to explore Ojas&apos;s projects,
          research, and experience.
        </p>

        <Link
          href="/"
          className="bg-ink text-bg hover:bg-accent hover:text-accent-ink mt-8 inline-flex h-11 items-center gap-2 rounded-full px-6 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </div>
    </main>
  );
}
