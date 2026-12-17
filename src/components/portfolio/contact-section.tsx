import { ArrowDownToLine, ArrowUpRight, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/portfolio/reveal";
import { portfolioProfile } from "@/lib/portfolio-data";

export function ContactSection() {
  return (
    <section id="contact" className="portfolio-section border-t border-portfolio-rule" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-24">
        <div>
          <p className="eyebrow text-primary">07 / Contact</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">Direct email is the best way to get in touch.</p>
        </div>
        <Reveal>
          <div className="max-w-3xl border-y border-portfolio-rule py-7 sm:py-9">
            <h2 id="contact-title" className="text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
              Let’s talk mobile.
            </h2>
            <a
              href={portfolioProfile.emailHref}
              className="mt-4 inline-flex max-w-full items-start gap-2 break-all text-base text-portfolio-blue underline decoration-portfolio-rule underline-offset-4 transition-colors hover:text-foreground sm:break-normal sm:text-xl"
            >
              <Mail className="mt-1 size-4 shrink-0" aria-hidden="true" />
              <span>{portfolioProfile.email}</span>
            </a>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-11 rounded-sm px-5">
                <a href={portfolioProfile.emailHref}>
                  <Mail aria-hidden="true" />
                  Email Kirubakaran
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 rounded-sm px-5">
                <a href={portfolioProfile.resumeHref} download={portfolioProfile.resumeDownload}>
                  <ArrowDownToLine aria-hidden="true" />
                  Download résumé
                </a>
              </Button>
            </div>
            <a
              href={portfolioProfile.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {portfolioProfile.linkedInLabel}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}