import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { Reveal } from "@/components/portfolio/reveal";
import { generativeAiExperience } from "@/lib/portfolio-data";

export function AiExperienceSection() {
  return (
    <section id="ai-experience" className="portfolio-section border-t border-portfolio-rule" aria-labelledby="ai-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-24">
        <SectionHeading number="05 / Additional experience" title="Generative AI, applied." note="A complementary part of a mobile-first engineering practice." />
        <Reveal>
          <article className="max-w-3xl border-t border-portfolio-rule pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="ai-title" className="text-xl font-semibold text-foreground sm:text-2xl">
                Generative AI development
              </h2>
              <span className="eyebrow text-portfolio-blue">{generativeAiExperience.duration}</span>
            </div>
            <ul className="mt-7 space-y-4">
              {generativeAiExperience.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  <ArrowUpRight className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-7">Tools and technologies</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {generativeAiExperience.technologies.map((technology) => (
                <li key={technology} className="text-sm text-foreground">
                  {technology}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}