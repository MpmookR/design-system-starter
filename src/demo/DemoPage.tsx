import { MenuIcon, SlidersHorizontalIcon } from 'lucide-react'
import { type RefObject, useEffect, useRef, useState } from 'react'

import { Button } from '@/components'
import { cn } from '@/lib/cn'

import { groups } from './catalogue'
import { DisplaySettings } from './DisplaySettings'
import { ElementPage } from './ElementPage'
import { Overview } from './Overview'
import { Sidebar } from './Sidebar'
import type { Theme } from './theme-values'
import { useRoute } from './use-route'

const SITE = 'Design system starter'

/**
 * The sidebar sits beside the page from 56rem. Below that, Browse opens it. It
 * measures the page in text size, so 200% text gets the narrow version.
 */
export function DemoPage() {
  const route = useRoute()
  const [theme, setTheme] = useState<Theme>('signature')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDisplayOpen, setIsDisplayOpen] = useState(false)
  const main = useRef<HTMLElement>(null)

  const group = groups.find(({ pages }) => pages.some(({ id }) => id === route))
  const page = group?.pages.find(({ id }) => id === route)

  useArrival(route, main)

  return (
    <div className="@container wrap-anywhere">
      <div className="mx-auto max-w-[90rem] px-4 pb-24 @2xl:px-8">
        <button
          type="button"
          onClick={() => main.current?.focus()}
          className="sr-only rounded-control bg-surface px-4 py-2 focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:px-4 focus:py-2"
        >
          Skip to content
        </button>

        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b py-3">
          <a
            href="#"
            aria-current={page ? undefined : 'page'}
            onClick={() => setIsMenuOpen(false)}
            className="flex min-h-11 items-center rounded-control font-semibold underline-offset-4 hover:underline"
          >
            {SITE}
          </a>
          <div className="flex flex-wrap gap-2 @4xl:-mr-5">
            <Button
              variant="secondary"
              aria-expanded={isMenuOpen}
              aria-controls="browse"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="@4xl:hidden"
            >
              <MenuIcon aria-hidden />
              Browse
            </Button>
            <Button
              variant="ghost"
              aria-expanded={isDisplayOpen}
              aria-controls="display"
              onClick={() => setIsDisplayOpen(!isDisplayOpen)}
            >
              <SlidersHorizontalIcon aria-hidden />
              Display
            </Button>
          </div>
        </header>

        <div id="display" hidden={!isDisplayOpen} className="border-b py-6">
          <DisplaySettings theme={theme} onThemeChange={setTheme} />
        </div>

        <div className="grid grid-cols-1 gap-10 pt-6 @4xl:grid-cols-[14rem_minmax(0,1fr)] @4xl:pt-12">
          {/* The padding leaves room for focus outlines, which scrolling clips. */}
          <div
            id="browse"
            className={cn(
              '-m-1.5 p-1.5 @4xl:sticky @4xl:top-4 @4xl:block @4xl:max-h-[calc(100dvh-2rem)] @4xl:self-start @4xl:overflow-y-auto',
              !isMenuOpen && 'hidden',
            )}
          >
            <Sidebar
              currentId={page?.id}
              onChoose={() => setIsMenuOpen(false)}
            />
          </div>
          <main
            ref={main}
            tabIndex={-1}
            className="@container min-w-0 outline-none"
          >
            {group && page ? (
              <ElementPage
                key={page.id}
                group={group}
                page={page}
                theme={theme}
              />
            ) : (
              <Overview />
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

/**
 * Does what a browser does for a new page: names it, starts at the top (or at
 * the linked group) and moves focus there, so screen readers announce it.
 */
function useArrival(route: string, main: RefObject<HTMLElement | null>) {
  const previous = useRef(route)

  useEffect(() => {
    const page = groups
      .flatMap(({ pages }) => pages)
      .find(({ id }) => id === route)
    document.title = page ? `${page.name}, ${SITE}` : SITE

    const isGroup = groups.some(({ id }) => id === route)
    const heading = isGroup
      ? document.getElementById(route)
      : main.current?.querySelector('h1')
    if (isGroup) heading?.scrollIntoView()
    // Focus stays put on the first load, as it would on any page.
    if (previous.current === route) return
    previous.current = route
    if (!isGroup) window.scrollTo(0, 0)
    heading?.focus({ preventScroll: true })
  }, [route, main])
}
