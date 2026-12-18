# Phase 1 — Foundation status

## Implemented in this starter

- Astro static project configuration.
- TypeScript strict configuration and path alias `@/*`.
- Tailwind CSS 4 using the official Vite plugin.
- NARA design tokens and Google Fonts setup (Cormorant Garamond + DM Sans).
- Shared base layout, responsive header, mobile navigation, and footer.
- Indonesian and English homepage foundations.
- Route placeholders for About, Services, Projects, Process, and Contact in both languages.
- Language-equivalent route helper.
- Conceptual local SVG hero asset.
- Local NARA agent skills and project documentation included.
- `.env.example` for the future site URL and WhatsApp configuration.

## Not completed in Phase 1

- Final photography and licensed project assets.
- Full page content and project detail pages.
- Project listing data and category filters.
- Consultation form and WhatsApp message generation.
- Final canonical, sitemap, and production SEO setup.
- Browser QA and Vercel deployment.

## Verification limitation

This scaffold was prepared with the required scripts, but a dependency install/build was not confirmed in this environment. The available Node runtime during preparation was 22.16.0, below Astro's current documented minimum of 22.23.4. Run `npm install`, `npm run check`, and `npm run build` under Node.js 22.23.4+ before treating the scaffold as verified.
