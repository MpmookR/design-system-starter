import { ChevronLeftIcon } from 'lucide-react'

import type { Group, Page } from './catalogue'
import type { Theme } from './theme-values'

interface ElementPageProps {
  group: Group
  page: Page
  theme: Theme
}

export function ElementPage({ group, page, theme }: ElementPageProps) {
  const { name, summary, Content } = page
  return (
    <article className="grid grid-cols-1 gap-14">
      <header>
        <a
          href={`#${group.id}`}
          className="-ml-1 inline-flex min-h-11 items-center gap-1 rounded-control pr-2 text-muted-foreground underline-offset-4 hover:underline"
        >
          <ChevronLeftIcon aria-hidden className="size-5" />
          {group.name}
        </a>
        <h1
          tabIndex={-1}
          className="mt-2 font-heading text-3xl leading-tight font-semibold text-balance outline-none @xs:text-4xl @2xl:text-5xl"
        >
          {name}
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-pretty">{summary}</p>
      </header>
      <Content theme={theme} />
    </article>
  )
}
