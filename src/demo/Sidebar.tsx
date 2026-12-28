import { ChevronRightIcon, ListFilterIcon } from 'lucide-react'
import { type ReactNode, useId, useState } from 'react'

import { cn } from '@/lib/cn'

import { groups } from './catalogue'
import { findPages, type Match } from './find-pages'

interface SidebarProps {
  /** The page on show, if it isn't the overview. */
  currentId?: string
  /** After someone chooses a page, such as to close a menu. */
  onChoose: () => void
}

/** Every page, in groups that open, with a filter above them. */
export function Sidebar({ currentId, onChoose }: SidebarProps) {
  const [query, setQuery] = useState('')
  const [openIds, setOpenIds] = useState(() => withGroupOf(currentId, []))
  const [previousId, setPreviousId] = useState(currentId)
  const isFiltering = query.trim() !== ''
  const found = isFiltering ? findPages(groups, query) : []
  const count = found.reduce((total, { matches }) => total + matches.length, 0)

  // Arriving on a page from anywhere shows where it sits in the list.
  if (currentId !== previousId) {
    setPreviousId(currentId)
    setOpenIds(withGroupOf(currentId, openIds))
  }

  const toggle = (id: string) =>
    setOpenIds(
      openIds.includes(id)
        ? openIds.filter((openId) => openId !== id)
        : [...openIds, id],
    )

  return (
    <nav aria-label="Design system">
      <label className="flex min-h-11 items-center gap-3 rounded-control border bg-surface px-4 has-[input:focus-visible]:focus-outline">
        <ListFilterIcon
          aria-hidden
          className="size-5 shrink-0 text-muted-foreground"
        />
        <span className="sr-only">Filter by name or state</span>
        <input
          type="search"
          value={query}
          placeholder="Filter"
          autoComplete="off"
          onChange={(event) => setQuery(event.target.value)}
          className="w-full min-w-0 self-stretch bg-transparent outline-none placeholder:text-muted-foreground"
        />
      </label>
      <p role="status" className="sr-only">
        {isFiltering && `${count} ${count === 1 ? 'result' : 'results'}`}
      </p>

      {isFiltering ? (
        <div className="mt-4 grid gap-4">
          {found.map(({ group, matches }) => (
            <div key={group.id}>
              <p className="px-3 text-sm text-muted-foreground">{group.name}</p>
              <PageLinks
                label={group.name}
                matches={matches}
                currentId={currentId}
                onChoose={onChoose}
              />
            </div>
          ))}
          {count === 0 && (
            <p className="px-3 wrap-anywhere">
              Nothing matches “{query.trim()}”. Try a part, such as button, or a
              state, such as error.
            </p>
          )}
        </div>
      ) : (
        <ul className="mt-4 grid gap-1">
          {groups.map((group) => (
            <GroupItem
              key={group.id}
              name={group.name}
              isOpen={openIds.includes(group.id)}
              onToggle={() => toggle(group.id)}
            >
              <PageLinks
                label={group.name}
                matches={group.pages.map((page) => ({ page }))}
                currentId={currentId}
                onChoose={onChoose}
              />
            </GroupItem>
          ))}
        </ul>
      )}
    </nav>
  )
}

function withGroupOf(pageId: string | undefined, openIds: string[]) {
  const group = groups.find(({ pages }) =>
    pages.some(({ id }) => id === pageId),
  )
  return group && !openIds.includes(group.id) ? [...openIds, group.id] : openIds
}

interface GroupItemProps {
  name: string
  isOpen: boolean
  onToggle: () => void
  children: ReactNode
}

function GroupItem({ name, isOpen, onToggle, children }: GroupItemProps) {
  const listId = useId()
  return (
    <li>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={onToggle}
        className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-control px-2 py-1.5 text-left hover:bg-selected"
      >
        <ChevronRightIcon
          aria-hidden
          className={cn(
            'size-4 shrink-0 transition-transform',
            isOpen && 'rotate-90',
          )}
        />
        {name}
      </button>
      <div id={listId} hidden={!isOpen} className="pb-2 pl-5">
        {children}
      </div>
    </li>
  )
}

interface PageLinksProps {
  label: string
  matches: Match[]
  currentId?: string
  onChoose: () => void
}

function PageLinks({ label, matches, currentId, onChoose }: PageLinksProps) {
  return (
    <ul aria-label={label}>
      {matches.map(({ page, because }) => (
        <li key={page.id}>
          <a
            href={`#${page.id}`}
            aria-current={page.id === currentId ? 'page' : undefined}
            onClick={onChoose}
            className="flex min-h-10 flex-wrap items-center gap-x-2 rounded-control px-3 py-1.5 hover:bg-selected aria-[current=page]:bg-selected aria-[current=page]:font-semibold"
          >
            {page.name}
            {because && (
              <span className="text-sm font-normal text-foreground">
                ({because.toLowerCase()})
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}
