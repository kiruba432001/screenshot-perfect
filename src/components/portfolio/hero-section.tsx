import { ArrowDown, ArrowDownToLine, ArrowUpRight, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { featuredProject, portfolioProfile } from "@/lib/portfolio-data";

export function HeroSection() {
  return (
    <section
      className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-24 lg:px-12 lg:pb-12 lg:pt-20"
      aria-labelledby="hero-title"
    >
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-y border-portfolio-rule py-3">
        <p className="eyebrow flex items-center gap-3">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          {portfolioProfile.role} / {portfolioProfile.location}
        </p>
        <p className="eyebrow">Mobile systems · production Android</p>
      </div>

      <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(17rem,0.7fr)] lg:gap-16">
        <div>
          <p className="eyebrow mb-5 text-portfolio-blue">Kotlin + Java / Android development</p>
          <h1
            id="hero-title"
            className="font-display text-5xl font-semibold leading-[0.94] sm:text-7xl lg:text-8xl"
          >
            Android
            <span className="block text-primary">Developer</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-portfolio-muted sm:text-xl">
            {portfolioProfile.summary}
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {portfolioProfile.supportingExperience.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="size-1.5 shrink-0 rounded-full bg-portfolio-blue" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-11 rounded-sm px-5">
              <a href={portfolioProfile.resumeHref} download={portfolioProfile.resumeDownload}>
                <ArrowDownToLine aria-hidden="true" />
                Download résumé
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 rounded-sm px-5">
              <a href={portfolioProfile.emailHref}>
                <Mail aria-hidden="true" />
                Get in touch
              </a>
            </Button>
          </div>
        </div>

        <a
          href="#projects"
          className="group border-t border-portfolio-rule pt-5 transition-colors hover:border-primary focus-visible:border-primary lg:pb-1"
          aria-label={`View featured project ${featuredProject.name}`}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-portfolio-blue">Featured / {featuredProject.name}</p>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </div>
          <p className="mt-8 font-display text-4xl font-semibold tabular-nums text-foreground sm:text-5xl">
            28 <span className="text-primary">→</span> 10
            <span className="ml-2 font-mono text-sm font-normal text-muted-foreground">MB</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">App size, reduced through code optimization and ProGuard.</p>
          <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-portfolio-rule pt-5">
            <span className="font-display text-4xl font-semibold tabular-nums text-portfolio-blue">~10%</span>
            <span className="max-w-40 text-sm leading-5 text-muted-foreground">Improvement in battery efficiency</span>
          </div>
          <p className="mt-7 flex items-center gap-2 text-xs text-muted-foreground">
            Explore the project <ArrowDown className="size-3" aria-hidden="true" />
          </p>
        </a>
      </div>
    </section>
  );
}