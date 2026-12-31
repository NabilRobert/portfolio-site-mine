<img src="public/favicon.svg" alt="The site's icon: a yellow N on dark ink" width="56">

# nabilrobert-portfolio-site

Muhammad Nabil Rinaldi's portfolio: an editorial, magazine-style site that presents each
project with a cover, a write-up and a guided tour of its screenshots and
charts, in English, Japanese and Indonesian. Built with Vue 3, TypeScript,
Tailwind CSS 4 and Vite.

Live at [nabilrobert.my.id](https://nabilrobert.my.id).

## Run it

Needs Node 24.

```bash
npm install
npm run dev
```

Before committing, run what CI runs (types, lint, formatting, tests and a
production build):

```bash
npm run check
```

CI also scans every commit for secrets with gitleaks
([`.github/workflows/ci.yml`](.github/workflows/ci.yml)).

## Layout

| Folder                    | What it holds                                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `src/content/projects/`   | One folder per project: `en.md`, `ja.md`, `id.md`, a cover, tour images, and a `.source.txt` for every image. |
| `src/content/`            | The content loader (`index.ts`), the front-matter schema (`schema.ts`), types and the interface strings.      |
| `src/content/locales/`    | Interface text in each language (`en.ts` is the reference; the others must match its keys).                   |
| `src/views/`              | One component per route: home, all projects, a project, not found.                                            |
| `src/components/`         | `layout/` (masthead, footer), `sections/` (page sections), `ui/` (cards, links, tour stops).                   |
| `src/composables/`        | Shared Vue logic: the current language and its strings (`useLocale`) and the page's head (`usePageHead`).     |
| `src/router/`             | Routes, with `/ja` and `/id` prefixes for the other languages.                                                |
| `src/styles/`             | The palette and type (`theme.css`), base styles (`main.css`) and write-up styles (`prose.css`).               |
| `build/`                  | The Vite plugins that turn Markdown into data, check it against the schema, drop drafts, and write the sitemap and each page's HTML. |
| `charts/`                 | The result charts as Vega-Lite specs; `npm run charts` draws them into the project folders.                  |
| `tests/`                  | Content, component, chart and site tests (Vitest).                                                            |
| `public/`                 | Files served as they are: the favicon, the touch icon, the CV and case-study PDFs.                            |
| `docs/planning/`          | Design notes and the record of library decisions.                                                             |
| `.github/workflows/`      | The CI workflow, run on pull requests and on pushes to `main`.                                                |

## Common changes

- **Add a project:** add a folder under `src/content/projects/` with the three
  Markdown files (a cover is optional; without one the card shows the
  project's initial). Set `draft: true` to see it in `npm run dev`
  without publishing it. `npm run check` reports anything missing or
  inconsistent between the languages.
- **Change a chart:** edit its file in `charts/`, run `npm run charts`, and
  commit the SVGs it writes.
- **Change the colours or type:** `src/styles/theme.css`.

## Docs

- [docs/guide.md](docs/guide.md): how the site works, in plain English: how a
  project folder becomes a page, step by step, a glossary, and where to
  change things.
- [docs/planning/](docs/planning/README.md): how the site was designed and
  why it is built this way.
  - [Design notes](docs/planning/design-notes.md): the magazine-cover concept,
    the palette and its contrast, type, covers, the content model and
    languages.
  - [Decisions](docs/planning/decisions.md): each library chosen, the reason,
    and what it was weighed against.
