# Erin / Palae Thwe — Portfolio

A graphic design portfolio inspired by the editorial typography and split project layout of 21elevencreative.com. Gummy pink, white, and black; built with Next.js 16 App Router, TypeScript, and CSS.

## Run locally

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. Validation commands:

```sh
pnpm lint
pnpm build
pnpm audit:contrast
```

## Content

The supplied 63-page portfolio is the content source. All 19 projects have dedicated `/projects/[slug]` case studies with original artwork, project descriptions, and next-project navigation. The homepage initially shows six projects; category filters expose branding, packaging, visual design, and illustration, and “Show all 19 projects” opens the whole collection.

The about and experience sections include education, tools, skills, languages, awards, scholarship, and community leadership. Direct email and telephone links use the contact details in the PDF. `/erin-resume.pdf` is the original résumé page extracted from that document. No contact form backend is required.

- `lib/portfolio.ts`: project and résumé content, category definitions, contact details.
- `public/images/portfolio/`: artwork rendered from the PDF, its portrait, and the first project's cover.
- `app/globals.css`: design tokens, typography, responsive layout, and reduced-motion support.
- `app/projects/[slug]/page.tsx`: case studies with URL-dependent content inside Suspense.
- `components/project-gallery.tsx`: project filters and collection expansion.

Project dates are shown only where the source supplies them. The résumé and leadership pages describe the AUMSC role as 2023 and 2022–2023 respectively; the website follows the résumé's 2023 label. The AI-assisted SchoolHouse rendering disclosure is retained.

## Accessibility

Semantic navigation, a skip link, visible keyboard focus, filter state announcements, responsive artwork, and reduced-motion support are included. `pnpm audit:contrast` checks the production text-color tokens against a 4.5:1 threshold. It does not evaluate text embedded in the original artwork.
