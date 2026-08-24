# El-Mehdi Boulaalam - academic website

A static academic website built with Astro. Content is written in English and kept in MDX or Markdown so it can be edited independently of the shared layouts.

## Run locally

Requirements: Node.js 22.12 or newer and npm.

```sh
npm install
npm run dev
```

Astro prints the local URL, normally `http://localhost:4321/`.

Run the same validation used for deployment:

```sh
npm run build
npm run preview
```

## Edit content

- Home: `src/pages/index.mdx`
- Research: `src/pages/research.mdx`
- CV: `src/pages/cv.mdx`
- Contact: `src/pages/contact.mdx`
- Publications and talks: `src/content/publications/`
- Navigation and site name: `src/components/Header.astro`
- Page metadata and social tags: `src/layouts/BaseLayout.astro`
- Colours, typography, spacing, and responsive rules: `src/styles/global.css`

Search for `TODO:` before publishing. Every detail not supplied in the initial brief is deliberately marked rather than inferred.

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
venue: "Venue"
year: 2027
month: 6
kind: "Poster"
links:
  - label: "PDF"
    url: "https://example.org/paper.pdf"
  - label: "code"
    url: "https://github.com/example/repository"
---
Optional abstract or notes can go here.
```

The Publications and CV pages both load this collection and sort it in reverse chronological order. Do not duplicate the entry in the CV.

## Assets still needed

Replace these placeholders while keeping the filenames, or update their references in the content:

| Asset | Path | Required dimensions | Content needed |
| --- | --- | --- | --- |
| Extreme-event figure | `public/images/research/extreme-events.svg` | 1440 x 900 px or larger, 8:5 | OSTIA/GLO12 event characterisation and forecast scores by lead time |
| Super-resolution figure | `public/images/research/super-resolution.svg` | 1440 x 900 px or larger, 8:5 | Matched input, target, and model outputs with shared colour scales |
| Operations figure | `public/images/research/operations.svg` | 1440 x 900 px or larger, 8:5 | OceanBench metrics or GLONET/EDITO inference workflow |
| Open Graph image | `public/og-image.svg` | 1200 x 630 px | Final social-sharing image; PNG is preferable for broad platform support |
| Favicon | `public/favicon.svg` | Square SVG, 64 x 64 viewBox or larger | Final monogram or mark |
| CV PDF | `public/cv.pdf` | A4 PDF | Current downloadable CV |
| IVTT poster | Add under `public/files/` | PDF | Final poster, then add its URL to the publication entry |

Every replacement research figure needs final alt text and a scientific caption in `src/pages/research.mdx`.

## Missing factual content

- Preferred email address
- GitHub, Google Scholar, LinkedIn, and ORCID URLs
- IVTT 2026 poster title, full author list, poster PDF, and BibTeX
- Exact evaluation period, models, metrics, and results for the extreme-event study
- Region, variables, resolutions, dataset, metrics, and results for super-resolution
- EDITO demo URL and confirmed attribution for publishing GLONET on Hugging Face
- CV dates, prior education and experience, accomplishments, skills, languages, and service

## GitHub Pages deployment

The workflow at `.github/workflows/deploy.yml` builds and deploys on pushes to `main`. In the GitHub repository settings, set **Pages -> Source** to **GitHub Actions**.

The Astro configuration automatically derives a project-page base path from `GITHUB_REPOSITORY`. A repository named `<username>.github.io` uses `/`; another repository uses `/<repository>/`.

For a custom domain later, set these GitHub Actions repository variables without changing the project structure:

```text
SITE_URL=https://example.org
BASE_PATH=/
```

Then add the domain in GitHub Pages settings. A `CNAME` file can be added to `public/` when the domain is known.
