import { SectionHeading } from "@/components/portfolio/section-heading";
import { Reveal } from "@/components/portfolio/reveal";
import { portfolioProfile } from "@/lib/portfolio-data";

export function AboutSection() {
  return (
    <section id="about" className="portfolio-section border-t border-portfolio-rule" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-24">
        <SectionHeading number="01 / About" title="Built for the details that matter." />
        <Reveal>
          <div className="max-w-3xl">
            <h2 id="about-title" className="sr-only">
              About {portfolioProfile.name}
            </h2>
            <p className="text-xl leading-9 text-foreground sm:text-2xl sm:leading-10">
              {portfolioProfile.summary}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
              Experienced in Java-to-Kotlin migration, third-party SDK integration, production support, and performance optimization. Additional experience spans React Native development, iOS releases, and professional Generative AI development.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}