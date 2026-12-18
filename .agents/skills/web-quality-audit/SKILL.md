---
name: web-quality-audit
description: Audit NARA Living & Space pages before completion or deployment for responsive quality, accessibility, interaction states, SEO, performance, localization, and honest portfolio content.
---

# Web Quality Audit

Run this skill after a page or feature is implemented and before deployment.

## 1. Functional checks

- Header navigation routes work.
- Mobile menu opens, closes, and exposes links to keyboard and screen readers.
- Language switch maps to the equivalent ID/EN page.
- Project filters show correct categories and update active state.
- Every project card opens the correct detail page.
- WhatsApp CTA uses configured contact details only.
- Form validates required fields and displays understandable errors.
- Form message is encoded correctly and opens WhatsApp only after successful validation.
- No false success message implies that the server stored an inquiry.

## 2. Responsive checks

Inspect at minimum:

- narrow mobile (around 360–390 px)
- large mobile (around 430 px)
- tablet portrait and landscape
- desktop (around 1280–1440 px)

Check for:

- horizontal overflow
- cropped or distorted images
- text overlapping images/buttons
- navigation wrapping unexpectedly
- tap targets that are too small
- hero content obscured by the image or header
- project gallery grid that breaks at narrow widths

## 3. Accessibility checks

- Semantic landmarks: header, nav, main, footer.
- One clear H1 per page and logical heading order.
- Keyboard access to every action.
- Visible focus indicators.
- Form labels, field hints, and errors are associated with their inputs.
- Interactive controls have accessible names.
- Images have useful alt text or empty alt when decorative.
- Contrast is sufficient for text, controls, and focus states.
- Motion respects `prefers-reduced-motion`.

## 4. Visual quality checks

- Correct NARA palette and type pair are used.
- Layout feels warm, editorial, and intentional—not like a generic repeated card template.
- Spacing and alignment are consistent.
- Hero photography supports text legibility.
- Hover/focus/active states are considered.
- Animation is subtle, useful, and not required to understand content.
- No placeholder text or broken images remain in production output.

## 5. SEO and localization checks

- Unique page title and meta description for every route.
- Canonical URL is correct.
- hreflang points to available localized equivalents.
- Open Graph metadata uses an appropriate image and localized text.
- Sitemap and robots.txt are available.
- All key content and form states are translated in ID and EN.
- No mixed-language content except intentional brand/service terms.

## 6. Content integrity

- Every demo project is labeled Concept Project / Concept Visualization.
- No fake testimonials, awards, clients, metrics, certification, or years of experience.
- Placeholder contact details are not presented as real contact data.
- Image sources/licenses are documented where relevant.

## 7. Build and release checks

- Run `npm run build`.
- Fix all build errors and console errors.
- Check direct navigation to nested project and `/en/` pages.
- Review the Vercel preview deployment before production promotion.
- Record any checks not performed; do not claim unverified checks passed.
