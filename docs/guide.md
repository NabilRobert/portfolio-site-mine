# How the site works

A plain-English guide to this repository: what the site is, how a project
folder becomes a page, the words the code uses, and where to make common
changes. The README has the commands and the folder map; this goes one level
deeper.

## What the site is

Muhammad Nabil Rinaldi's portfolio, at https://nabilrobert.my.id. It is a
single-page app: the browser downloads the site once, and moving between
pages happens without a full reload. It comes in three languages: English at
`/`, Japanese under `/ja` and Indonesian under `/id`.

Every project is a folder of files, not code. The home page starts with who
the author is and how to reach him, then shows a card for each project; a project's page has its write-up and a guided tour of its
screenshots and charts. Nothing is fetched from a server or a database: the
build turns the content into files that a static web host can serve.

The build writes one HTML file per page and language, such as
`ja/projects/pitstop/index.html`, plus `404.html` for addresses that match no
page. The host needs to serve them: for an address, the file at that path, or
else `index.html` in that folder, or else `404.html` with status 404. In Caddy:

```
try_files {path} {path}/index.html
file_server
handle_errors {
	@missing expression {err.status_code} == 404
	handle @missing {
		rewrite * /404.html
		file_server
	}
}
```

That setting, and putting the site online, are outside this repository: CI
only checks the code.

## The flow: from a project folder to a page

Take Pitstop, opened in Japanese at `/ja/projects/pitstop`.

```mermaid
flowchart TD
  A["src/content/projects/pitstop/ja.md<br/>front matter + Markdown"] -->|"?frontmatter"| B
  A -->|"?details"| B
  B["build/markdown.ts: markdownContent<br/>parse, check against the schema, typeset"] --> C["src/content/index.ts: load<br/>one Project per file and language"]
  B --> D["a small file per project and language:<br/>write-up HTML + tour"]
  E["src/router/index.ts<br/>/ja/projects/:slug"] --> F["src/views/ProjectView.vue"]
  C -->|"getProject"| F
  D -->|"loadProjectDetails, when the page opens"| F
  F -->|"usePageHead"| G["the page's head:<br/>title, canonical address, languages"]
  F --> H["ProjectArticle.vue<br/>headline, cover, facts, write-up, tour"]
```

1. **The content.** `src/content/projects/pitstop/ja.md` starts with front
   matter (the title, summary, links, status, tour and so on, as YAML between
   two `---` lines), followed by the write-up in Markdown.
2. **The content is asked for in two parts.** `src/content/index.ts` uses
   Vite's `import.meta.glob` to import every `.md` file twice. With
   `?frontmatter`, it gets what cards and headings need, bundled with the
   site. With `?details`, it gets the write-up and the tour, as a separate
   small file that is only downloaded when that project's page opens.
3. **The build turns each part into data.** `build/markdown.ts: markdownContent`
   is a Vite plugin. For each import, `markdownPart` reads which part is
   wanted, and `partValue` does the work:
   - `parseMarkdown` splits the front matter from the Markdown (gray-matter)
     and turns the Markdown into HTML (marked, with SmartyPants for curly
     quotes);
   - `checkedFrontMatter` checks the front matter against the schema in
     `src/content/schema.ts` (`projectFrontMatter`) and typesets its
     reader-facing text with `typesetFrontMatter`. A mistake stops the build
     with the file's name and what is wrong.
4. **Drafts are dropped first.** In a production build,
   `build/markdown.ts: draftContent` runs before the step above. For a project
   whose `en.md` says `draft: true` (`isDraftProject`), it replaces every file
   with an empty stub, so none of its text or images reaches the site. Only
   the folder's name remains, in the file lists inside the main JavaScript
   file.
5. **The content becomes projects.** `src/content/index.ts: load` turns each
   file's front matter into a `Project` (`toProject`, with the cover found by
   `coverFor`), grouped by language and sorted by `order`. Pages read them
   through `getProjects`, `getProject`, `getProjectsByCategory` and
   `getProjectsByStage`.
6. **The app starts.** `src/main.ts` creates the Vue app with the router
   (`src/router/index.ts: createAppRouter`) and the head manager (@unhead/vue).
   `src/App.vue` is the frame every page shares: the header, the footer, and
   the `lang` attribute on the page.
7. **The router picks the page.** `/ja/projects/pitstop` matches the
   Japanese project route, which shows `src/views/ProjectView.vue` with
   `slug: 'pitstop'` and records the language in the route's `meta.lang`.
   Each view is its own small file, downloaded the first time it is needed.
   `src/composables/useLocale.ts: useLocale` reads the language from the route,
   giving every component the current language, its strings (`t`) and helpers
   for links that stay in that language.
8. **The page loads its details.** `ProjectView.vue` gets the project with
   `getProject`, then calls `src/content/index.ts: loadProjectDetails`, which
   downloads the write-up and tour and turns each image name into its built
   file (`toTourScreenshot`, `imageFor`). If the reader has already moved on
   when the reply arrives, it is dropped. If the download fails (typically in
   a tab left open across a deploy, once the file it asks for has been
   replaced), `ProjectArticle` says so and offers a button to reload.
9. **The page sets its head.** `src/composables/usePageHead.ts: usePageHead`
   sets the browser tab's title, the description, the link-preview tags, the
   canonical address and the address of the same page in each other language.
   The rules for each kind of page are in `src/content/pageHeads.ts`
   (`projectHead` here). The build writes the same head into each page's own
   HTML file (`build/pages.ts: staticPages`), so link previews and crawlers,
   which don't run JavaScript, see it too.
10. **The page is drawn.** `src/components/sections/ProjectArticle.vue`
    splits the title into the headline and subtitle (`splitTitle`), then shows
    the cover (`CoverImage`), the facts and links (`TextLink`), the write-up,
    and one `TourStop` per screenshot or chart.

The home page works the same way, with less. `src/views/HomeView.vue` shows
`AboutSection` first (who the author is, four results he can show, where he
is, what he is looking for, and his email and CV), then `ApproachSection` (how
he thinks about AI, and the parts of an AI system with the project that builds
each one), then asks `getProjectsByStage` for the projects:
"Start here" (the first finished projects by `order`), the other finished
ones, then those in progress or planned. `ProjectGrid` shows a `ProjectCard`
for each. No details are downloaded for it. `src/views/ProjectsView.vue`
groups every project by category instead (`getProjectsByCategory`), without
the about section. The header (`SiteHeader`) shows the email address and the
CV on every page. The home page's h1 is the author's name in `AboutSection`;
on other pages the header shows the name as a link home.

Behind every page sits a painted sky (`src/components/layout/SkyBackdrop.vue`,
picture in `src/assets/sky/`). It stays fixed while the page scrolls, and
`src/styles/motion.css` pans it from the top of the painting to the bottom as
the reader goes down the page. Text never sits straight on the sky: it is on
parchment panels, plaques or the navy header.

An address that matches no route shows `src/views/NotFoundView.vue`. It is
always in English, even under `/ja`, because the route that catches these
addresses is set to English. The host answers with `404.html` and status 404,
and the page also tells search engines to skip it with a `noindex` tag.

The production build also writes `sitemap.xml`, listing every published page
in every language (`build/sitemap.ts: sitePages`), and `robots.txt`, which
lets every crawler in and points to the sitemap (`build/sitemap.ts: sitemap`). The hosting layer adds its own rules
for AI crawlers to the live `robots.txt`, so that file is longer than the one
built here.

## Glossary

- **Vite:** the tool that runs the site while you work on it (`npm run dev`)
  and builds the files that go online (`npm run build`). Settings:
  `vite.config.ts`.
- **Vite plugin:** a piece of code that changes how Vite treats some files.
  This site has four, in `build/`: `markdownContent` and `draftContent`
  (`build/markdown.ts`), `sitemap` (`build/sitemap.ts`) and `pages`
  (`build/pages.ts`).
- **Route:** a rule that says which view shows for an address. They are in
  `src/router/index.ts`, one set per language.
- **Bundle:** the JavaScript files the build produces. Whatever is imported
  with `eager: true` goes in the main file, which every visitor downloads.
- **Front matter:** the settings at the top of a Markdown file, between two
  `---` lines, written in YAML. For a project: its title, pitch, summary,
  category, order, status, links and tour.
- **Schema:** the rules front matter must follow, written with Zod in
  `src/content/schema.ts`. The TypeScript types in `src/content/types.ts` are
  built from it, so the rules and the types can't drift apart.
- **Locale:** one of the site's languages: `en`, `ja` or `id`. Each has a route
  prefix (`''`, `/ja`, `/id`, in `src/content/constants.ts`) and its interface
  strings in `src/content/locales/`.
- **Interface strings:** the site's own text (menus, headings, labels), as
  opposed to project content. `en.ts` is the reference.
- **`satisfies LocaleStrings`:** the last line of `ja.ts` and `id.ts`. It tells
  TypeScript to check that the file has exactly the same keys as `en.ts`, so a
  missing or misspelt string fails the type check.
- **Composable:** a function that components share, named `use…`:
  `useLocale` (the current language and its strings) and `usePageHead` (the
  page's head).
- **Tailwind tokens:** the named colours and fonts in `src/styles/theme.css`
  (`navy`, `parchment`, `gold`, `azure`, …), used in class names such as
  `text-navy` or `bg-parchment`. Tailwind's own colours are switched off, so
  only these exist.
- **Utilities:** the site's own Tailwind classes, also in `theme.css`:
  `eyebrow` (small spaced capitals), `display` (Cinzel capitals), `frame`
  (the page's width and margins), `panel` (a parchment card with a gold edge)
  and `ornate` (gold corner pieces on a panel; it needs `relative`).
- **Card frame:** the metal round a project card's cover, like a collectible
  card's rarity: gold for "Start here", silver for the other finished work,
  bronze for work in progress (`src/components/ui/cardFrame.ts`). On the All
  projects page, where groups are categories, each card takes it from its own
  status.
- **Scroll animations:** the sky's pan and the card turning over from its
  back as it comes into view (`src/styles/motion.css`). They run on the
  browser's scroll position, with no JavaScript, and only where the browser
  supports scroll-driven animations and the visitor has not asked for reduced
  motion; everyone else sees a still sky and plain cards.
- **Draft and published:** a project with `draft: true` in its front matter
  appears in `npm run dev`, tagged "Draft, not published", and is left out of
  production builds. Removing the line from all three files publishes it.
- **Pitch:** one sentence in plain words, for a reader who isn't an
  engineer. The card shows it before the summary, which can be technical.
- **Category:** the group a project sits in on the All projects page:
  `portfolio`, `opensource` or `other` (`categories` in
  `src/content/constants.ts`). Empty groups aren't shown.
- **Stage:** the group a project sits in on the home page, worked out from
  its status (`stages`, `finishedStatuses` and `START_HERE_COUNT` in
  `src/content/constants.ts`). Live, CI and archived projects are finished;
  the first three of them by `order` are "Start here".
- **Featured:** `featured: true` adds a tag to a project's card. A test allows
  at most one.
- **Status:** the label on a project page, such as "Live", "CI" or "In review".
  The allowed values are in `src/content/constants.ts` (`statuses`); each needs
  a label in every language.
- **Cover:** the 5:7 picture for a project (`cover.svg`), shown inside the
  card frame. Covers are drawn by hand as SVG, with the lettering (Cinzel, and Noto
  Serif JP for kanji) converted to outlines so they need no font files. There
  is no cover generator in this repository; edit the SVG.
- **Source record:** a `<name>.source.txt` beside every image, saying where it
  came from. An image's still, phone and language versions share one record.
  A test fails if one is missing.
- **Tour and tour stop:** a project page's guided tour. Each stop is one
  screenshot or chart from the `screenshots` front matter, with a walk-through
  (`description`) and a key (`terms`), shown by `src/components/ui/TourStop.vue`.
- **Still:** a still image shown instead of an animation to visitors who
  prefer reduced motion (`still` in the front matter).
- **Language version of an image:** `chart.ja.svg` is used instead of
  `chart.svg` on the Japanese page, if it exists (`imageFor`).
- **Narrow chart:** `chart-narrow.svg`, the same chart drawn 360 px wide, shown
  on screens under 40rem (640 px) instead of the wide one.
- **Vega-Lite chart:** the result charts are described in `charts/*.ts` and
  drawn to SVG by `npm run charts` (`charts/render.ts: render`). A test fails
  if a committed SVG no longer matches its description (the drift test,
  `tests/charts.spec.ts`).
- **SmartyPants:** turns straight quotes into curly ones (`Anna's` becomes
  `Anna’s`), and `--` and `...` into a dash and an ellipsis, at build time.
- **Canonical address and hreflang:** tags in a page's head that tell search
  engines the page's one true address, and where the same page is in each
  other language.
- **Open Graph:** the `og:` tags that give a link its title and description
  when it is shared in a chat or on social media. Here they are only added by
  JavaScript (see step 9 of the flow), so a preview service that doesn't run
  JavaScript won't see them.
- **CI:** the checks GitHub runs on every pull request and every push to `main`
  (`.github/workflows/ci.yml`): the same `npm run check` you run locally,
  then a gitleaks scan of every commit for secrets.

## Layout

See the table in the [README](../README.md). In short: content in
`src/content/`, pages in `src/views/`, building blocks in `src/components/`
(`layout/`, `sections/`, `ui/`), styles in `src/styles/`, build-time code in
`build/` and `charts/`, tests in `tests/`.

## Where to change things

- **Add a project:** make a folder `src/content/projects/<slug>/` with
  `en.md`, `ja.md` and `id.md`. Copy the front matter of a similar project and
  change it; `order` sets its place. Add a `cover.svg` and a
  `cover.source.txt`; without a cover, the card shows the project's initial.
  Start with `draft: true` and look at it in `npm run dev`. `npm run check`
  tells you about anything missing or different between the languages.
- **Change which projects come first:** their `order` in all three Markdown
  files. The first three finished ones are "Start here"; to show more or
  fewer, change `START_HERE_COUNT`.
- **Change the about text, location or what the author is looking for:**
  `about` in all three locale files. `about.proof` and `approach.parts` are
  keyed by project slug and link to that project (`withProjects` in
  `src/content/index.ts` skips a slug with no published project); keep each
  line true to that project's page. The email and CV links come from
  `src/content/profile.ts`.
- **Translate a project:** edit its `ja.md` and `id.md`. The links, settings
  and images must match `en.md` (a test checks); only the words differ.
- **Change interface text:** `src/content/locales/en.ts`, `ja.ts` and `id.ts`.
  Add a new string to all three.
- **Add a tour stop:** add an entry under `screenshots:` in all three Markdown
  files, put the image in the project folder, and give it a `.source.txt`.
- **Change or add a chart:** a chart's data and drawing are in
  `charts/<name>.ts` and its words, in all three languages, in
  `charts/<name>.text.ts`. Add a new chart to the `charts` list in
  `charts/render.ts`. Then run `npm run charts` and commit the SVGs it writes.
  A new chart also needs a `.source.txt` and a `screenshots:` entry.
- **Change the palette or fonts:** `src/styles/theme.css`; the fonts are
  loaded in `src/main.ts` from Fontsource packages. The chart colours
  are in `charts/theme.ts` (`C`); after changing them, run `npm run charts`.
  The contrast notes at the top of `theme.css` say which colours are dark or
  light enough for text.
- **Change the sky:** replace `src/assets/sky/sky.webp` and update its
  `sky.source.txt`. If the new picture has a different shape, change the
  width and height in `SkyBackdrop.vue` and the `94vh` in `motion.css`.
- **Add a page:** add a view in `src/views/` that calls `usePageHead`, add it
  to `pageRoutes` in `src/router/index.ts` (it then exists in all three
  languages), add its strings to the locale files, give it a title and
  description rule in `src/content/pageHeads.ts`, add its path to
  `build/sitemap.ts: sitePages` and its head to `build/pages.ts: headFor`,
  and, if it belongs in the menu, add it to
  `links` in `src/components/layout/SiteHeader.vue`.
- **Add a status:** add it to `statuses` in `src/content/constants.ts` and a
  label for it under `status` in each locale file.
- **Change the contact details or the domain:** `src/content/profile.ts`. An
  empty contact value is left out of the page.
- **Replace the CV:** put the PDF in `public/`. If its name changes, update
  `cv` in `src/content/profile.ts`; a test checks the file exists.
- **Change the site's title or description:** `meta` in the locale files, and
  the same English text in `index.html` (a test checks they match).
- **Before committing:** run `npm run check`. It runs the type check, ESLint
  (including the size limits), the formatting check, the tests and a
  production build, the same as CI.
