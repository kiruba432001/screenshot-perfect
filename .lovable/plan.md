# Kirubakaran M. — Premium Developer Portfolio Plan

## Goal
Create a polished, minimal personal portfolio for Kirubakaran M. that presents his Android specialization, mobile application work, React Native/iOS releases, and Generative AI experience. The resume will be the sole source of truth for dates, employers, project details, education, achievements, links, and contact information; no missing facts will be invented.

## Page and content
Build one responsive portfolio page at `/`, replacing the starter placeholder after approval. Keep the requested content order and provide clear section navigation:

1. **Hero and introduction** — name, role, concise positioning, and primary contact/resume actions.
2. **About me** — resume-grounded professional summary.
3. **Technical skills** — grouped mobile, language, platform, and AI skills as supported by the resume.
4. **Professional experience** — employers, titles, dates, and measurable outcomes from the resume.
5. **Featured projects** — selected projects with concise context, contribution, technologies, and links where supplied.
6. **Generative AI experience** — highlight the stated one year of professional experience, with specific tools and work only when confirmed by the resume.
7. **Education** — resume-provided qualifications.
8. **Contact** — verified email and professional links, plus the proposed form approach below.
9. **Footer** — compact identity, links, and copyright.

## Visual direction
Use a premium engineering-editorial style rather than a dashboard or stock portfolio template: charcoal/graphite surfaces, restrained electric-blue accents, crisp high-contrast type, generous whitespace, subtle rules and grid alignment, and small monospaced metadata. Keep the name and mobile-development identity prominent in the first viewport. Use provided project visuals only when available; otherwise make the work readable through strong typography and restrained project layouts rather than generic stock imagery. Define light/dark semantic color tokens in `src/styles.css` using the existing OKLCH token system, with the requested dark appearance as the default. Use a distinctive sans-serif for display/body and a monospaced companion for technical labels; load any hosted fonts through the document head, not CSS remote imports.

## Responsive behavior
Use mobile-first layouts, with practical layout shifts around 640px, 768px, and 1024px. Keep navigation compact on narrow screens, stack section content without horizontal overflow, allow project details and skill groups to wrap, and expand to a spacious editorial grid on larger screens. Preserve readable text and comfortable touch targets at every width.

## Motion and interaction
Use Framer Motion for a small number of purposeful reveals and hover/focus transitions, with reduced-motion preferences honored. Avoid continuous decorative motion and keep content visible if animation is unavailable. Use Lucide icons only where they clarify an action; use the existing shadcn/ui components for interactive controls where appropriate.

## Reusable structure
Keep the page content in focused portfolio sections and share a small set of primitives:

```text
src/routes/index.tsx
src/components/portfolio/
  portfolio-nav.tsx
  section-heading.tsx
  hero-section.tsx
  about-section.tsx
  skills-section.tsx
  experience-section.tsx
  projects-section.tsx
  ai-experience-section.tsx
  education-section.tsx
  contact-section.tsx
  site-footer.tsx
src/lib/portfolio-data.ts
src/styles.css
```

`portfolio-data.ts` will hold resume-derived content and supplied links so section components stay presentation-focused. Reusable UI will be limited to navigation, section headings, project/experience presentation, and contact actions; avoid nesting decorative cards or turning the page into a dashboard.

## Resume and contact
- **Resume download:** add the supplied resume as a downloadable PDF at a stable public path and connect the hero/contact actions to it. Do not show a download action until the file is provided.
- **Contact form:** recommended approach is a small validated form that sends through a server-side email provider, with a visible direct-email fallback. This requires a sender identity and provider secret; do not store submissions in a database by default. If delivery credentials are not ready, use the direct email link rather than a form that falsely claims to send.

## SEO and deployment readiness
Set route-specific title, description, Open Graph title/description/type, and Twitter card metadata for the portfolio. Add a social image only if an actual absolute image URL is selected and used. Keep the source GitHub-ready, verify the production build and page behavior, and document the deployment target. The current project is TanStack Start using Vite, Tailwind CSS v4, existing shadcn/ui components, Lucide, and a Nitro Cloudflare Worker target; it is not a plain Vite SPA, and Framer Motion is not currently installed. Preserve that foundation rather than replacing the router. Validate Vercel compatibility against the chosen TanStack Start adapter before claiming Vercel readiness; do not silently change the current deployment runtime.

## Technical implementation notes
- Build only after plan approval and after the resume is supplied.
- Use the existing `/` route, Tailwind v4 token conventions, and installed shadcn/ui and Lucide packages.
- Add Framer Motion as a project dependency only if approved with this plan, then verify it works with the existing server-rendered setup.
- Do not enable a backend merely for visual form markup; enable Lovable Cloud only if the user proceeds with server-side email delivery.
- Verify the finished page at mobile and desktop widths, check route metadata and resume download behavior, and run the existing relevant routing tests.
