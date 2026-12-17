# Kirubakaran M. — Premium Android Developer Portfolio

## Goal
Build a polished, minimal personal portfolio for Kirubakaran M., using the resume as the source of truth for career, education, project, contact, and achievement details. The visual experience will be completed first; resume-dependent copy and the downloadable PDF will be added when the resume is supplied. No unsupported claims, project URLs, client names, testimonials, metrics, or achievements will be invented.

## Page and content
Create one responsive page at `/`, replacing the starter placeholder after approval. Keep the requested sections and the hierarchy below:

1. **Hero and introduction** — lead with “Android Developer” and Kotlin/Java specialization; React Native, iOS releases, and Generative AI remain supporting experience.
2. **About me** — use only a resume-grounded summary.
3. **Technical skills** — group skills supported by the resume, with Android strongest.
4. **Professional experience** — include only verified titles, organizations, dates, and outcomes.
5. **Featured projects** — present RemoteCom Scout as the strongest project. Visually emphasize the confirmed app-size reduction (28 MB to 10 MB) and approximately 10% battery-efficiency improvement, alongside background services, SMS/MMS/RCS handling, Room DB, and API synchronization. Do not invent project links or client identity.
6. **Generative AI experience** — keep the stated one year of professional experience secondary to Android; use specific tools or work only if the resume confirms them.
7. **Education** — resume-provided details only.
8. **Contact** — direct email link only, using the verified address when available.
9. **Footer** — compact identity and verified links only.

## Visual direction and behavior
Use a premium engineering-editorial style: dark graphite surfaces, restrained electric-blue accents, crisp type, generous spacing, subtle rules and grid alignment, and small monospaced metadata. Keep the name and Android specialization prominent in the first viewport. Use project visuals only if supplied; otherwise present verified project details with strong typography rather than generic stock imagery. Define semantic OKLCH tokens in `src/styles.css` and keep the dark graphite theme as the default. Use a distinctive sans-serif with a monospaced companion.

Use minimal, performance-friendly Framer Motion transitions only where they improve hierarchy, honor reduced-motion preferences, and keep content visible without animation. Use Lucide icons only for clear actions and the existing shadcn/ui components where appropriate. Design mobile-first and verify layouts around 640px, 768px, and 1024px; keep navigation compact, avoid horizontal overflow, and preserve comfortable touch targets.

## Reusable structure
Keep `/` as the page entry and separate presentation into focused section modules, backed by a small content module:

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

Keep reusable UI to navigation, section headings, project/experience presentation, and contact actions. Store resume-derived content and supplied links in `portfolio-data.ts`; do not fill unknown content with fictional examples.

## Resume, contact, and search metadata
- **Resume download:** add the user's existing resume PDF as a downloadable asset at a stable path when supplied. Until then, omit the download action rather than link to a placeholder.
- **Contact:** show a direct email link only. Do not add a form, backend, database, or Lovable Cloud.
- **SEO:** set route-specific title, description, Open Graph title/description/type, and Twitter card metadata. Add social image tags only if the page uses a genuine absolute image URL.

## Technical implementation notes
The project currently uses TanStack Start with Vite, Tailwind CSS v4, existing shadcn/ui components, Lucide, and Nitro's Cloudflare Worker target; Framer Motion is not installed yet. Preserve this foundation and router. Keep GitHub integration ready, but do not change the deployment runtime or adapter without discussing it first. Build the visual experience before resume-dependent content, then verify mobile/desktop rendering, metadata, accessible motion, and the real PDF download when available. Run the existing relevant routing tests before completion.
