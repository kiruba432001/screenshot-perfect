import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { Reveal } from "@/components/portfolio/reveal";
import { experience } from "@/lib/portfolio-data";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="portfolio-section border-t border-portfolio-rule"
      aria-labelledby="experience-title"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-24">
        <SectionHeading number="02 / Experience" title="Professional experience." />
        <Reveal>
          <article className="max-w-3xl border-t border-portfolio-rule pt-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <p className="eyebrow text-portfolio-blue">{experience.role}</p>
                <h2 id="experience-title" className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">
                  {experience.organization}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{experience.location}</p>
              </div>
              <span className="eyebrow shrink-0 sm:pt-1">{experience.dates}</span>
            </div>
            <ul className="mt-8 space-y-4">
              {experience.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  <ArrowUpRight className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}