import { LinkIcon } from 'lucide-react'

import { cn } from '@/lib/cn'

import { groups } from './catalogue'

/** Every page as an illustrated tile, by group. */
export function Overview() {
  return (
    <div className="grid grid-cols-1 gap-16">
      <header className="grid grid-cols-1 gap-5">
        <h1
          tabIndex={-1}
          className="font-heading text-3xl leading-tight font-semibold text-balance outline-none @xs:text-4xl @2xl:text-5xl"
        >
          Design system starter
        </h1>
        <p className="max-w-2xl text-xl text-pretty @2xl:text-2xl">
          The parts, colours and patterns to start a project from, ready to
          carry a different brand.
        </p>
      </header>

      {groups.map((group) => (
        <section key={group.id} aria-labelledby={group.id}>
          <div className="flex items-center gap-2">
            <h2
              id={group.id}
              tabIndex={-1}
              className="scroll-mt-8 font-heading text-3xl font-semibold outline-none"
            >
              {group.name}
            </h2>
            <a
              href={`#${group.id}`}
              aria-label={`Link to ${group.name}`}
              className="grid size-8 place-items-center rounded-full text-muted-foreground hover:text-foreground"
            >
              <LinkIcon aria-hidden className="size-4" />
            </a>
          </div>
          <p className="mt-2 max-w-prose">{group.summary}</p>
          <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-8 @xs:grid-cols-2 @3xl:grid-cols-3">
            {group.pages.map(({ id, name, Art }) => (
              <li key={id}>
                <a href={`#${id}`} className="group block rounded-card">
                  <span
                    className={cn(
                      'grid aspect-16/9 place-items-center rounded-card border',
                      group.tile,
                    )}
                  >
                    <Art />
                  </span>
                  <span className="mt-3 block font-semibold underline-offset-4 group-hover:underline">
                    {name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
