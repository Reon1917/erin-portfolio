# Erin — Portfolio

A responsive Swiss-inspired portfolio for a Bangkok-based graphic designer and visual artist. Built with Next.js App Router, TypeScript, and CSS; no external UI or animation dependencies.

## Run locally

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000.

```sh
pnpm lint
pnpm build
```

## Personalize

- `lib/portfolio.ts`: set Erin's real email, replace the two concept project descriptions, and update project metadata.
- `public/images/`: replace the generated concept artwork with real projects, keeping the filenames or updating the paths in the project data.
- `app/page.tsx`: edit the draft introduction and biography.
- `app/globals.css`: edit the red, black, white, and pastel purple design tokens.
- `app/layout.tsx`: update search and social metadata.

Both current projects are explicitly marked as independent concepts. No client names, professional history, or actual contact details have been assumed. The contact button opens an honest availability note until `portfolio.email` is configured, then becomes a direct email link. There is no backend, form submission, or message storage.

Each project opens a dedicated, statically generated page at `/projects/form-and-function` or `/projects/between-the-lines`, with project-specific metadata, back-to-work navigation, and a next-project link. Includes mobile navigation, reduced-motion support, responsive artwork, a skip link, and a keyboard-accessible contact dialog.

## Contrast checks

Run `pnpm audit:contrast` after changing the color tokens in `app/globals.css`. The check reads the production palette and verifies all configured text/background combinations against a 4.5:1 threshold, including hover text and text selection. It also checks the luminance calculation against reference values.

The red surface is `#d32c25` (white text: 5.05:1). Secondary text uses solid `#595959` on white and `#b8b8b8` on the dark footer. There are no translucent text colors. Decorative dividers, colored bullets, outlined geometric ornaments, navigation superscripts, and filler labels have been removed. Content is separated by spacing; keyboard focus outlines remain visible. Links and small controls have a minimum height of 44px.

This is a source-level contrast check, not a complete accessibility certification. A browser-based audit should also check rendered states, keyboard navigation, zoom/reflow, and replacement project imagery before publication.
