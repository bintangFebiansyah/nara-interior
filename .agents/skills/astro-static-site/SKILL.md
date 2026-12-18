---
name: astro-static-site
description: Implement and maintain NARA Living & Space as a lightweight Astro, TypeScript, and Tailwind CSS 4 static multi-page website deployed on Vercel; use for routing, content structure, components, forms, and deployment decisions.
---

# Astro Static Site for NARA

## Architecture constraints

- Use Astro with TypeScript and Tailwind CSS 4.
- Use static output for the MVP.
- Deploy the generated `dist/` directory on Vercel.
- Do not add a Vercel adapter unless server rendering or a required Vercel-specific service is approved.
- Avoid a client-side SPA framework for content-first pages. Use Astro components and small scripts for the few interactive controls.
- Keep content/data separate from visual components.

## Routing and locale

- Indonesian is the default at `/` with no locale prefix.
- English uses `/en/`.
- Core route pairs: `/about/` ↔ `/en/about/`, `/services/` ↔ `/en/services/`, `/projects/` ↔ `/en/projects/`, `/process/` ↔ `/en/process/`, `/contact/` ↔ `/en/contact/`.
- Project detail slugs should be stable across locales when possible.
- Language switch maps to the equivalent localized route; use a clear fallback if one is not available.
- Add canonical and hreflang metadata for localized pages.

## Content model

Keep projects as typed content or Astro content collections. Each project should include:

- `slug`
- `category` (`residential` | `commercial`)
- localized title and summary
- concept status label
- room/project type
- style and material palette where appropriate
- hero image and gallery
- meaningful alt text

Do not create fake client data or testimonials.

## Components

Prefer reusable components for repeated structures:

- `SiteHeader`
- `MobileNavigation`
- `SiteFooter`
- `LanguageSwitcher`
- `PrimaryButton` / `TextLink`
- `SectionHeading`
- `ProjectCard`
- `ProjectFilter`
- `ProjectGallery`
- `ConsultationForm`
- `WhatsAppLink`

Do not abstract one-off markup unless it simplifies a real repeated pattern.

## WhatsApp and form behavior

- Keep NARA's WhatsApp number in one typed configuration value or environment variable.
- Do not store submissions in a database.
- Validate required fields on the client.
- Encode the message with `encodeURIComponent` before creating the WhatsApp URL.
- Do not use an example phone number as a live destination.
- If the number is not configured, show a clear setup message instead of opening a broken link.
- Explain that form submission opens WhatsApp and is not stored by the website.

## Tailwind and styling

- Use CSS variables/design tokens for brand colors.
- Use Tailwind CSS 4 with Astro's supported Vite integration setup.
- Avoid mixing multiple styling systems without a concrete reason.
- Keep class names readable; extract components for repeated patterns.
- Ensure responsive typography and spacing rather than relying on fixed desktop dimensions.

## JavaScript budget

- Prefer HTML/CSS for simple interactions.
- Add client JavaScript only for language persistence if needed, mobile menu behavior, project filtering, and form message construction.
- Avoid heavy animation packages for simple reveal/hover effects.
- Respect `prefers-reduced-motion`.

## Verification

After each substantial implementation task:

1. Run type checks and lint scripts if present.
2. Run the production build.
3. Test direct URL access for localized routes and project detail pages.
4. Test language switching, category filtering, and contact flow.
5. Inspect desktop and mobile layouts.
