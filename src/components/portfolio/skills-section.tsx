import { SectionHeading } from "@/components/portfolio/section-heading";
import { Reveal } from "@/components/portfolio/reveal";
import { skillGroups } from "@/lib/portfolio-data";

export function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section border-t border-portfolio-rule" aria-labelledby="skills-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-24">
        <SectionHeading number="04 / Technical skills" title="Android first. Built to branch out." />
        <Reveal>
          <h2 id="skills-title" className="sr-only">
            Technical skills
          </h2>
          <div className="max-w-3xl divide-y divide-portfolio-rule border-t border-portfolio-rule">
            {skillGroups.map((group, index) => (
              <div
                key={group.label}
                className="grid gap-3 py-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-7 sm:py-6"
                role="group"
                aria-labelledby={`skill-category-${index}`}
              >
                <h3 id={`skill-category-${index}`} className="eyebrow pt-1">
                  {String(index + 1).padStart(2, "0")} / {group.label}
                </h3>
                <ul className="flex flex-wrap gap-x-4 gap-y-2.5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="text-sm leading-6 text-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}