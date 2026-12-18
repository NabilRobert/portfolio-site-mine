// The fixed lists the content is checked against. Kept free of any library,
// so the site's bundle can use them without pulling in the schema validator.

export const categories = ['portfolio', 'opensource', 'other'] as const
export const statuses = ['live', 'ci', 'archived', 'wip', 'proposed', 'review'] as const

// The home page groups projects by how far along they are, not by kind, so a
// reader who opens only a few sees the finished work first. "Start here" is
// the first few finished projects by `order`; the rest of the finished ones
// come next, then everything still being built or only planned.
export const stages = ['start', 'finished', 'progress'] as const
export const finishedStatuses: readonly string[] = ['live', 'ci', 'archived']
/** How many finished projects the "Start here" row shows: one row of covers on a wide screen. */
export const START_HERE_COUNT = 3

/** Each language's route prefix: English at /, the others under /ja and /id. */
export const localePrefixes = { en: '', ja: '/ja', id: '/id' } as const

/** '/projects' in a language with prefix '/ja' is '/ja/projects'; '/' is '/ja'. */
export function prefixedPath(prefix: string, path: string): string {
  if (path === '/') return prefix || '/'
  return `${prefix}${path}`
}
