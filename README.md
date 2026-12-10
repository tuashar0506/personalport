# Tushar Pradhan — Cybersecurity Portfolio

A responsive, single-page portfolio for Tushar Pradhan, an Ethical Hacking and Cybersecurity student. Built with React, TypeScript, and Vite, with a dramatic image-led hero and a vivid purple visual identity.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Create the production site with `npm run build`. Vite writes the static site to `dist/`.

## Cloudflare Pages

The project is configured for the existing Cloudflare Pages setup:

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

The site uses root-relative routes and the canonical domain `https://tusharpradhan.com.np/`.

## Portfolio features

- Responsive single-page layout with an image-led hero using the supplied mountain and motorcycle photo.
- Sticky navigation, mobile menu, reading progress bar, back-to-top control, and scroll-reveal effects.
- Light and dark themes saved in local storage.
- Searchable quick navigation with the Ctrl/Command + K shortcut.
- Project cards with category filters, text search, and source repository links.
- Verified TryHackMe and CognitivEdge certificate previews, including the Behavioural Intelligence completion badge, full PDF, and verification link.
- Coursework and guided lab highlights for digital forensics, cybersecurity practice, and network infrastructure.
- Public TryHackMe and Hack The Box practice profile links.
- Interactive, read-only browser terminal with virtual files and static network demonstrations.
- Recent public GitHub repository list loaded from GitHub's public API, with a clear fallback state.
- Print-friendly CV page at `public/resume.html`; direct phone and email details are omitted from the public page.
- Keyboard focus states and reduced-motion support.

## Main content files

- `src/data/portfolio.ts`: profile, education, skills, and selected projects.
- `src/assets/mountain-rider.webp`: supplied hero photograph.
- `src/sections/`: page sections and navigation.
- `src/pages/portfolio.css`: site layout, theme, responsive rules, and animation.
- `public/resume.html`: viewable and printable CV page.
- `index.html`: page metadata and social preview information.
