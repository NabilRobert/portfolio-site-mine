// The site's content. Projects are Markdown files with YAML front matter:
//
//   src/content/projects/<slug>/en.md   (required)
//   src/content/projects/<slug>/ja.md   (required)
//   src/content/projects/<slug>/id.md   (required)
//   src/content/projects/<slug>/cover.(webp|png|jpg|svg)   (optional, 5:7 portrait)
//   src/content/projects/<slug>/<name>.(webp|png|jpg|gif|svg)   (optional screenshots, listed under
//                                                                `screenshots` in the front matter;
//                                                                <name>.ja.svg and so on replace it
//                                                                in that language, e.g. a translated chart,
//                                                                and <name>-narrow.svg is shown on phones)
//   src/content/projects/<slug>/<name>.source.txt   (where each image came from; required, and
//                                                    shared by <name>-still.* for an animation)
//
// Adding a project is adding a folder; nothing else needs to change. A project
// with `draft: true` shows in the dev preview but is left out of production builds.
// tests/content.spec.ts checks every project is complete in every language.
import en from './locales/en'
import ja from './locales/ja'
import id from './locales/id'
import {
  START_HERE_COUNT,
  categories,
  finishedStatuses,
  localePrefixes,
  prefixedPath,
  stages,
  statuses,
} from './constants'
import type {
  Category,
  Locale,
  LocaleCode,
  DetailsPart,
  FrontMatterPart,
  Project,
  ProjectDetails,
  ProjectScreenshot,
  Stage,
  TourScreenshot,
} from './types'

export { profile } from './profile'
export { categories, prefixedPath, stages, statuses }
export { shortTitle, splitTitle } from './titles'
export * from './pageHeads'
export type * from './types'

export const locales: Record<LocaleCode, Locale> = {
  en: { prefix: localePrefixes.en, label: 'EN', strings: en },
  ja: { prefix: localePrefixes.ja, label: '日本語', strings: ja },
  id: { prefix: localePrefixes.id, label: 'ID', strings: id },
}
export const defaultLocale: LocaleCode = 'en'

export function isLocale(value: unknown): value is LocaleCode {
  return typeof value === 'string' && value in locales
}

// Each .md file arrives already parsed, in two parts (see build/markdown.ts):
// the front matter, bundled with the site because every page lists projects,
// and the details (write-up and tour), a separate file fetched only when the
// project's own page opens.
// The query names must be written out here (Vite reads them before the code
// runs); build/markdown.ts accepts exactly these two.
const frontMatters = import.meta.glob<FrontMatterPart>('./projects/*/*.md', {
  query: '?frontmatter',
  import: 'default',
  eager: true,
})
const details = import.meta.glob<DetailsPart>('./projects/*/*.md', {
  query: '?details',
  import: 'default',
})
// Every image in a project folder, as its built URL.
const images = import.meta.glob<string>('./projects/*/*.{webp,png,jpg,jpeg,gif,svg}', {
  import: 'default',
  eager: true,
})

const segments = (path: string) => path.split('/')
const slugOf = (path: string) => segments(path).at(-2) ?? ''

function coverFor(slug: string): string | null {
  const key = Object.keys(images).find((p) => slugOf(p) === slug && /\/cover\.\w+$/.test(p))
  return key ? (images[key] ?? null) : null
}

/**
 * A file named in a project's front matter, as its built URL ('' if it is missing).
 * A language's own version, such as chart.ja.svg for chart.svg, is preferred when it exists.
 */
function imageFor(slug: string, file: string, lang: LocaleCode): string {
  const localised = file.replace(/(\.\w+)$/, `.${lang}$1`)
  return images[`./projects/${slug}/${localised}`] ?? images[`./projects/${slug}/${file}`] ?? ''
}

function toProject(slug: string, fm: FrontMatterPart): Project {
  return {
    slug,
    title: fm.title,
    pitch: fm.pitch,
    summary: fm.summary,
    category: fm.category,
    order: fm.order ?? 999,
    featured: Boolean(fm.featured),
    draft: Boolean(fm.draft),
    status: fm.status ?? '',
    stack: fm.stack ?? '',
    links: fm.links ?? [],
    cover: coverFor(slug),
    coverAlt: fm.coverAlt ?? '',
  }
}

function load(): Record<LocaleCode, Project[]> {
  const byLocale: Record<LocaleCode, Project[]> = { en: [], ja: [], id: [] }
  for (const [path, fm] of Object.entries(frontMatters)) {
    const lang = (segments(path).at(-1) ?? '').replace(/\.md$/, '')
    // In a production build a draft's front matter is only { draft: true }
    // (build/markdown.ts: draftContent), so it is skipped before anything else is read.
    if (!isLocale(lang) || (fm.draft && !import.meta.env.DEV)) continue
    byLocale[lang].push(toProject(slugOf(path), fm))
  }
  for (const list of Object.values(byLocale)) list.sort((a, b) => a.order - b.order)
  return byLocale
}

const projectsByLocale = load()

export function getProjects(lang: LocaleCode): Project[] {
  return projectsByLocale[lang]
}

export function getProject(lang: LocaleCode, slug: string): Project | null {
  return getProjects(lang).find((p) => p.slug === slug) ?? null
}

function toTourScreenshot(slug: string, lang: LocaleCode, s: ProjectScreenshot): TourScreenshot {
  return {
    src: imageFor(slug, s.src, lang),
    still: s.still ? imageFor(slug, s.still, lang) : '',
    narrow: imageFor(slug, s.src.replace(/(\.\w+)$/, '-narrow$1'), lang),
    alt: s.alt,
    caption: s.caption ?? '',
    description: s.description ?? '',
    terms: s.terms ?? [],
  }
}

/** A project's write-up and tour, fetched on demand; empty if there is none in that language. */
export async function loadProjectDetails(lang: LocaleCode, slug: string): Promise<ProjectDetails> {
  const loadPart = details[`./projects/${slug}/${lang}.md`]
  if (!loadPart) return { html: '', screenshots: [] }
  const { html, screenshots } = await loadPart()
  return { html, screenshots: screenshots.map((s) => toTourScreenshot(slug, lang, s)) }
}

/** The categories that have at least one project, in display order. */
export function getProjectsByCategory(lang: LocaleCode): { id: Category; projects: Project[] }[] {
  const all = getProjects(lang)
  return categories
    .map((id) => ({ id, projects: all.filter((p) => p.category === id) }))
    .filter((c) => c.projects.length)
}

/** The home page's groups (see `stages` in constants.ts), leaving out any that are empty. */
export function getProjectsByStage(lang: LocaleCode): { id: Stage; projects: Project[] }[] {
  const all = getProjects(lang)
  const finished = all.filter((p) => finishedStatuses.includes(p.status))
  const byStage: Record<Stage, Project[]> = {
    start: finished.slice(0, START_HERE_COUNT),
    finished: finished.slice(START_HERE_COUNT),
    progress: all.filter((p) => !finishedStatuses.includes(p.status)),
  }
  return stages.map((id) => ({ id, projects: byStage[id] })).filter((g) => g.projects.length)
}

/**
 * Pairs locale text keyed by project slug with the project itself, in the
 * text's order. A slug with no published project is skipped, so a draft or
 * a renamed project can't leave a broken link on the page.
 */
export function withProjects<T>(lang: LocaleCode, bySlug: Record<string, T>): { project: Project; value: T }[] {
  const pairs: { project: Project; value: T }[] = []
  for (const [slug, value] of Object.entries(bySlug)) {
    const project = getProject(lang, slug)
    if (project) pairs.push({ project, value })
  }
  return pairs
}
