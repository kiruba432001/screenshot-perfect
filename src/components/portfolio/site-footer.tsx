import { ArrowUp } from "lucide-react";

import { portfolioProfile } from "@/lib/portfolio-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-portfolio-rule">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{portfolioProfile.name}</span>
          <span className="mx-2 text-portfolio-blue">/</span>
          {portfolioProfile.role}
        </p>
        <a href="#top" className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          Back to top <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}