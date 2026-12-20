import { siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border bg-bg-alt/60 border-t py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="text-ink font-serif text-xl leading-none tracking-[-0.03em]"
            aria-label="Back to top"
          >
            O<em className="text-accent italic">N</em>
          </a>
          <span className="text-border-strong" aria-hidden="true">
            ·
          </span>
          <p className="text-muted font-mono text-[10px] tracking-[0.16em] uppercase">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-muted hover:text-accent-text font-mono text-[10px] tracking-[0.18em] uppercase transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
