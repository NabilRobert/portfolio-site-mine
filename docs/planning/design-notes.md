# Design notes

The site was redesigned in October 2026, from a Windows 98-style desktop to
an editorial look modelled on magazine and book covers. In December 2026 it
was restyled again as a bright sky fantasy, in the mood of sky-faring fantasy
role-playing games: a painted sky, parchment panels framed in gold, a
character sheet and collectible cards. Only the mood and the genre's
conventions were borrowed; every picture, ornament and layout was made for
this site, and no game's logos, characters, art, interface or fonts are used.
These notes record the brief and the choices that shaped it.

## The concept

- **A journey down through the sky.** A painted sky sits behind every page
  and pans from night blue at the top to bright cloud at the foot as the
  reader scrolls (`SkyBackdrop.vue`, `styles/motion.css`). Text never sits on
  the painting: it is on parchment panels, plaques or the navy header.
- **The home page opens on a character sheet.** The name (the page's h1),
  role, one-line lead and contact, then the results he can show, each with
  the project behind it, then the facts a recruiter asks first. On a phone,
  name, lead and contact fit on the first screen.
- **A party and a deck.** The seven parts of an AI system are a party of
  cards, each played by a project. Projects are collectible cards: the 5:7
  cover in a metal frame (gold for "Start here", silver for the other
  finished work, bronze for work in progress) that turns over from a compass
  back as it scrolls into view, over a numbered caption: `01 MCP-backbone`,
  then a one-line summary. A dotted gold route links the groups.
- **A project page is a sheet for the project.** The project's name is the
  headline and the rest of its title the subtitle. The cover sits beside the
  facts (stack, status, links) and the write-up, all on one framed panel.
  Below, a guided tour walks through the screenshots and charts one stop at a
  time, each on its own panel.
- **Evidence over adjectives.** Every claim on a project page links to the
  repository or results that back it, and every image records where it came
  from.

## Palette

A clear-sky palette: navy ink on cream parchment, framed in gold, over a
night-blue sky. Tailwind's default colours are switched off
(`src/styles/theme.css`), so only these can be used.

| Token        | Hex       | Use                                            |
| ------------ | --------- | ---------------------------------------------- |
| `night`      | `#0b1a36` | The page behind the sky picture                |
| `navy`       | `#1b2340` | Text on panels, banners, buttons               |
| `slate`      | `#3a4260` | Secondary text                                 |
| `parchment`  | `#fff8ea` | Panels; text on navy                           |
| `vellum`     | `#f6ead0` | Boxes inside panels                            |
| `mist`       | `#e6d3a8` | Rules and borders inside panels, tags          |
| `gold`       | `#b8862b` | Frames, ornaments                              |
| `gold-light` | `#f3d27a` | Current page, CV button, focus halo, accents   |
| `gold-ink`   | `#7a4f10` | Labels on panels                               |
| `azure`      | `#1d5fb8` | Links on panels                                |
| `sky`        | `#4f9be3` | Decoration                                     |
| `silver`     | `#9aa7b8` | Silver card frame                              |
| `bronze`     | `#a8693a` | Bronze card frame                              |

Contrast (WCAG) on parchment: navy 14.6:1, slate 9.3:1, gold-ink 6.7:1 and
azure 5.9:1; on vellum: navy 12.9:1, slate 8.3:1, gold-ink 6.0:1 and azure
5.2:1, so all four carry body text on both. On navy, parchment is 14.6:1 and
gold-light 10.5:1; on night, 16.4:1 and 11.8:1. Navy on gold-light is 10.5:1.
Plain gold (3.1:1 on parchment) is kept to frames, rules and ornaments.

The charts, the hand-drawn diagrams in the project folders and the covers
keep the October palette (ink `#1a222c`, cream `#ebd4c1`, yellow `#ffea35`,
skin `#f9b288`, blue `#3773a5`, deep blue `#2a4a84`, red `#eb3230`). Each is
drawn on its own dark ground and sits in a gold frame or on a panel, so it
reads as a picture within the page; its contrast is as recorded for the
October design (cream on ink 11.2:1, yellow on ink 13.0:1).

## Type

- **Cinzel** (classical capitals) for the name, headlines and banners,
  **Nunito** (rounded) for text, and **Zen Maru Gothic** (rounded) for
  Japanese. All three are SIL Open Font License 1.1 and self-hosted through
  Fontsource, with no requests to other sites. Zen Maru Gothic comes split
  into Unicode ranges, so a page downloads only the Japanese glyphs it uses.
  Small letter-spaced capitals mark labels and captions.
- **Japanese** follows strict line-breaking rules, spaces Latin letters and
  digits slightly apart from Japanese, and sets headings with proportional
  kana. Cinzel has no kana, so Japanese headlines fall through to Zen Maru
  Gothic.
- The charts keep their own Helvetica layout (`charts/text-width.ts`), so the
  font change does not affect them.
- Paragraphs avoid ending on a single word, and straight quotes become
  typographic ones at build time.

## Covers

Each cover is drawn for the site as an SVG, in the October palette, in a simple
book-cover style: a large word at the top (MCP, EVAL, PIT, GATE …), a small
caption, one illustration, and a word at the foot. The lettering is set in
Cinzel and, for kanji, Noto Serif JP (both SIL Open Font License), converted
to outlines so the covers need no font files. Each cover has a
`cover.source.txt` saying how it was made.

## Content model

- A project is a folder in `src/content/projects/<slug>/`: `en.md`, `ja.md`
  and `id.md` (front matter plus a Markdown write-up), an optional cover, and
  tour images, each with a `.source.txt`.
- The front matter is checked against a schema at build time, and the tests
  check that every language has the same links, settings and images.
- A tour stop has a walk-through (what the reader is looking at) and a key
  (what each term, number and colour means), for a reader new to the project.
- Charts are drawn from specs in `charts/` at two widths, the narrow one for
  phones, and in each language.
- `draft: true` shows a project in the dev preview only; its text and images
  are left out of production builds.

## Languages

English, Japanese and Indonesian, in a formal register (です・ます in
Japanese; "Anda" in Indonesian). Japanese and Indonesian are written for
meaning rather than translated word for word. English is at `/`, the others
under `/ja` and `/id`.

## Accessibility

- A skip link, a focus ring in navy with a gold halo (navy shows on the
  panels, gold on the sky), and the page language set for each locale.
- Scroll animations (the sky's pan, the cards turning) are CSS scroll
  timelines only, and run only where the browser supports them and the
  visitor has not asked for reduced motion; everyone else sees a still sky
  and plain cards.
- Covers on cards are decorative (the caption names the project); on a
  project page, a cover that shows something real has alt text.
- Animations have a still image for visitors who prefer reduced motion.
- Layouts are checked at 375 px and on desktop, with no sideways scrolling.
