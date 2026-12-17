import { GraduationCap } from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { Reveal } from "@/components/portfolio/reveal";
import { education } from "@/lib/portfolio-data";

export function EducationSection() {
  return (
    <section id="education" className="portfolio-section border-t border-portfolio-rule" aria-labelledby="education-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-24">
        <SectionHeading number="06 / Education" title="Foundations in engineering." />
        <Reveal>
          <article className="flex max-w-3xl gap-4 border-t border-portfolio-rule pt-5 sm:gap-6">
            <GraduationCap className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="flex w-full flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h2 id="education-title" className="text-lg font-semibold text-foreground sm:text-xl">
                  {education.qualification}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{education.institution}</p>
                <p className="mt-2 text-sm text-muted-foreground">{education.result}</p>
              </div>
              <span className="eyebrow shrink-0 sm:pt-1">{education.dates}</span>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}