import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import { AboutSection } from "@/components/portfolio/about-section";
import { AiExperienceSection } from "@/components/portfolio/ai-experience-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { EducationSection } from "@/components/portfolio/education-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { PortfolioNav } from "@/components/portfolio/portfolio-nav";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { portfolioProfile } from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: `${portfolioProfile.name} — Android Developer` },
      {
        name: "description",
        content:
          "Portfolio of Kirubakaran M., an Android Developer specializing in Kotlin, Java, production mobile apps, and Android performance optimization.",
      },
      { property: "og:title", content: `${portfolioProfile.name} — Android Developer` },
      {
        property: "og:description",
        content:
          "Android development with Kotlin and Java, selected production projects, and verified mobile engineering experience.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:px-4 focus:py-3 focus:text-foreground">
        Skip to content
      </a>
      <div id="top" className="min-h-screen bg-background text-foreground">
        <PortfolioNav />
        <main id="main-content" className="mx-auto w-full max-w-[1600px]">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <AiExperienceSection />
          <EducationSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
