# El-Mehdi Boulaalam - academic website

A static academic website built with Astro. Content is written in English and kept in MDX or Markdown so it can be edited independently of shared layouts.

## Run locally

Requirements: Node.js 22.12 or newer and npm.

```sh
npm install
npm run dev
```

Astro prints the local URL, normally `http://localhost:4321/`.

Run the deployment validation with:

```sh
npm run build
npm run preview
```

## Edit content

- Home: `src/pages/index.mdx`
- Research: `src/pages/research.mdx`
- Publications and talks: `src/content/publications/`
- CV: `src/pages/cv.mdx`
- Coursework annex: `src/pages/coursework.mdx`
- Contact: `src/pages/contact.mdx`
- Asset placeholders: `src/components/AssetPlaceholder.astro`
- Navigation and site name: `src/components/Header.astro`
- Page metadata and social tags: `src/layouts/BaseLayout.astro`
- Colours, typography, spacing, and responsive rules: `src/styles/global.css`

## Add a publication or talk

Create a Markdown file in `src/content/publications/`. Use this frontmatter shape:

```yaml
---
title: "Title"
authors:
  - name: "First Author"
    isMe: false
  - name: "El-Mehdi Boulaalam"
    isMe: true
venue: "Venue, city, month and year"
year: 2027
month: 6
kind: "Poster"
links:
  - label: "PDF"
    url: "https://example.org/paper.pdf"
abstract:
  - "First abstract paragraph."
  - "Second abstract paragraph."
---
```

The Publications and CV pages both load this collection and sort it in reverse chronological order. The CV suppresses abstracts to remain concise.

## Outstanding material

- Profile photograph: `public/images/profile.jpg`, square crop, at least 800 x 800 px.
- Mercator Ocean International logo: `public/images/logos/mercator-ocean.svg`, transparent background.
- Toulouse INP-ENSEEIHT logo: `public/images/logos/enseeiht.svg`, transparent background.
- INSA Toulouse logo: `public/images/logos/insa-toulouse.svg`, transparent background.
- Extreme-event research image: `public/images/research/extreme-events.png`, 1600 px wide, 8:5 aspect ratio, showing an OSTIA or GLO12 peak SST-anomaly map beside a lead-time skill plot.
- Super-resolution research image: `public/images/research/super-resolution.png`, 1600 px wide, 8:5 aspect ratio, with matched low-resolution input, ground truth, and one output per architecture on a shared colour scale.
- Deployment research image: `public/images/research/deployment.png`, 1600 px wide, 8:5 aspect ratio, showing the GLONET on-demand interface or request-to-output workflow.
- Compiled academic CV: replace the valid placeholder at `public/cv.pdf` with the current LaTeX output.
- IVTT poster PDF, after November 2026.
- Full official name of the IVTT venue; replace the acronym on first mention once confirmed.

The labelled asset blocks are rendered by `src/components/AssetPlaceholder.astro`. Replace them with semantic `img` elements when the files arrive, retaining descriptive alt text. Keep the editable source for every research figure and add a caption that can stand alone.

## GitHub Pages deployment

The workflow at `.github/workflows/deploy.yml` builds and deploys pushes to `main`. The repository is named `Ykuzaa.github.io`, producing the root URL `https://ykuzaa.github.io`.

For a custom domain later, set these GitHub Actions repository variables:

```text
SITE_URL=https://example.org
BASE_PATH=/
```

Then add the domain in GitHub Pages settings and add its `CNAME` file to `public/`.
