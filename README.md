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
- Profile, institution logos, and research images: `public/images/`
- Downloadable reports: `public/reports/`
- CV LaTeX source: `cv/El-Mehdi_Boulaalam_CV.tex`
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

## Compile the CV

The downloadable CV is generated from `cv/El-Mehdi_Boulaalam_CV.tex`. With
[Tectonic](https://tectonic-typesetting.github.io/) installed, rebuild it with:

```sh
tectonic -o public cv/El-Mehdi_Boulaalam_CV.tex
```

Commit the source and `public/cv.pdf` together so the HTML and PDF versions stay aligned.

## Outstanding material

- IVTT poster PDF, after November 2026.
- Full official name of the IVTT venue; replace the acronym on first mention once confirmed.

## GitHub Pages deployment

The workflow at `.github/workflows/deploy.yml` builds and deploys pushes to `main`. The repository is named `Ykuzaa.github.io`, producing the root URL `https://ykuzaa.github.io`.

For a custom domain later, set these GitHub Actions repository variables:

```text
SITE_URL=https://example.org
BASE_PATH=/
```

Then add the domain in GitHub Pages settings and add its `CNAME` file to `public/`.
