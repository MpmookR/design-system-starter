import type { Group, Page } from './catalogue'

export interface Match {
  page: Page
  /** The keyword that matched, when the name didn't. */
  because?: string
}

/** Groups with a match for the query, by page name or by keyword. */
export function findPages(groups: Group[], query: string) {
  const wanted = query.trim().toLowerCase()
  const includes = (text: string) => text.toLowerCase().includes(wanted)
  return groups
    .map((group) => ({
      group,
      matches: group.pages.flatMap((page): Match[] => {
        if (includes(page.name)) return [{ page }]
        const because = page.keywords.find(includes)
        return because ? [{ page, because }] : []
      }),
    }))
    .filter(({ matches }) => matches.length > 0)
}
