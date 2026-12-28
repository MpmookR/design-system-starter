import { cn } from '@/lib/cn'

import { Section } from '../PageParts'
import { type Theme, themeValue } from '../theme-values'

const sizes = [
  ['Page title', 'text-5xl', 'font-heading text-5xl font-semibold'],
  ['Form question', 'text-3xl', 'font-heading text-3xl font-semibold'],
  ['Section title', 'text-2xl', 'font-heading text-2xl font-semibold'],
  ['Introduction', 'text-lg', 'text-lg'],
  ['Body, labels and buttons', 'text-base', 'text-base'],
  ['Hint', 'text-sm', 'text-sm'],
]

/** The first name in a font list, such as Fraunces. */
const fontName = (stack: string) =>
  stack
    .split(',')[0]
    .replaceAll("'", '')
    .replace(' Variable', '')
    .replace('system-ui', 'The device’s own font')

export function TypePage({ theme }: { theme: Theme }) {
  return (
    <>
      <Section title="Fonts in this theme">
        <dl className="grid grid-cols-1 gap-8 @2xl:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Headings</dt>
            <dd className="font-heading text-4xl font-semibold">
              {fontName(themeValue(theme, 'heading-font'))}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Everything else</dt>
            <dd className="text-4xl">
              {fontName(themeValue(theme, 'body-font'))}
            </dd>
          </div>
        </dl>
      </Section>
      <Section title="Sizes">
        <ul className="grid grid-cols-1 gap-6">
          {sizes.map(([name, size, className]) => (
            <li key={name}>
              <p className={cn('leading-tight wrap-anywhere', className)}>
                {name}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{size}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
