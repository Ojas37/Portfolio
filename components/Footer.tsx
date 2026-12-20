import { siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border bg-bg border-t pt-10 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:py-10 sm:pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] sm:flex-row sm:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3 text-center">
          <a
            href="#top"
            className="text-ink inline-flex min-h-[44px] min-w-[44px] items-center justify-center font-serif text-xl leading-none tracking-[-0.03em]"
            aria-label="Ojas Neve — Back to top"
          >
            <span aria-hidden="true">
              O<em className="text-accent italic">N</em>
            </span>
          </a>
          <span className="text-border-strong hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <p className="text-muted font-mono text-[10px] tracking-[0.16em] uppercase">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-5"
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-muted hover:text-accent-text inline-flex min-h-[44px] items-center px-2 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
