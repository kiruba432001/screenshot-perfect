import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { Reveal } from "@/components/portfolio/reveal";
import { additionalProjects, featuredProject } from "@/lib/portfolio-data";

export function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section border-t border-portfolio-rule" aria-labelledby="projects-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-24">
        <SectionHeading number="03 / Selected work" title="Built, refined, shipped." note="A closer look at production mobile work." />
        <div className="min-w-0">
          <Reveal>
            <article className="border-y border-portfolio-rule py-7 sm:py-9" aria-labelledby="projects-title">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="eyebrow text-portfolio-blue">01 / Featured project</span>
                <span className="eyebrow">{featuredProject.role}</span>
              </div>
              <h2 id="projects-title" className="mt-5 text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
                {featuredProject.name}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                {featuredProject.summary}
              </p>

              <div className="mt-8 grid gap-px border-y border-portfolio-rule bg-portfolio-rule sm:grid-cols-2">
                {featuredProject.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0 bg-background px-5 py-6 sm:px-7 sm:py-8">
                    <p className="font-display text-4xl font-semibold tabular-nums text-portfolio-blue sm:text-5xl">
                      {metric.value}
                    </p>
                    <p className="mt-3 text-sm font-medium text-foreground">{metric.label}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{metric.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                <div>
                  <h3 className="eyebrow">Engineering work</h3>
                  <ul className="mt-4 space-y-3">
                    {featuredProject.details.map((detail) => (
                      <li key={detail} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                        <ArrowUpRight className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="eyebrow">Technologies</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {featuredProject.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-sm border border-portfolio-rule px-2.5 py-1.5 font-mono text-xs text-muted-foreground"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {additionalProjects.map((project, index) => (
              <Reveal key={project.name}>
                <article className="h-full border-t border-portfolio-rule pt-5">
                  <p className="eyebrow text-portfolio-blue">0{index + 2} / {project.role}</p>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">{project.name}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                        <ArrowUpRight className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <p className="eyebrow mt-6">Stack</p>
                  <p className="mt-2 text-xs leading-6 text-portfolio-muted">
                    {project.technologies.join(" · ")}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}