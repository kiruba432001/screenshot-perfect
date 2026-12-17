import { ArrowDownToLine, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navigation, portfolioProfile } from "@/lib/portfolio-data";

export function PortfolioNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-portfolio-rule bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <a
          className="flex w-fit items-center gap-3 rounded-sm text-sm font-semibold text-foreground focus-visible:outline-none"
          href="#top"
          aria-label={`${portfolioProfile.name}, home`}
        >
          <span className="grid size-8 place-items-center border border-portfolio-rule font-mono text-xs text-primary">
            KM
          </span>
          <span>{portfolioProfile.name}</span>
        </a>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:justify-end" aria-label="Main">
          {navigation.map((item) => (
            <a
              key={item.href}
              className="rounded-sm py-1 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground sm:text-sm"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
          <Button asChild size="sm" className="h-9 shrink-0 rounded-sm px-3 text-xs sm:text-sm">
            <a href={portfolioProfile.resumeHref} download={portfolioProfile.resumeDownload}>
              <ArrowDownToLine aria-hidden="true" />
              Resume
            </a>
          </Button>
          <a
            href={portfolioProfile.linkedIn}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            title="LinkedIn profile"
            className="inline-flex items-center gap-1 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
          >
            LinkedIn
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}