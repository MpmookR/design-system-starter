import { contrast } from '@/lib/contrast'
import { interfacePairs, textPairs } from '@/theme/pairs'

import { Section } from '../PageParts'
import { type Theme, themeValue } from '../theme-values'

const colours = [
  ['background', 'The page'],
  ['surface', 'Cards, fields and secondary buttons'],
  ['foreground', 'Text'],
  ['muted-foreground', 'Hints and quieter text'],
  ['primary', 'The main action, finished steps and highlights'],
  ['primary-hover', 'The main action under a pointer'],
  ['selected', 'A chosen or hovered item'],
  ['current', 'The step someone is on'],
  ['attention', 'A step that needs another look'],
  ['warning', 'Behind a warning card'],
  ['warning-icon', 'The icon on a warning card'],
  ['danger', 'Errors'],
  ['disabled', 'Actions that aren’t available'],
  ['border', 'Edges of cards and controls'],
  ['ring', 'The focus outline'],
] as const

const readable = (name: string) =>
  name.charAt(0).toUpperCase() + name.slice(1).replaceAll('-', ' ')

export function ColourPage({ theme }: { theme: Theme }) {
  const ratio = (first: string, second: string) =>
    // Rounded down, so it never claims more than there is.
    Math.floor(
      contrast(themeValue(theme, first), themeValue(theme, second)) * 10,
    ) / 10

  return (
    <>
      <Section title="Colours in this theme">
        <ul className="grid grid-cols-1 gap-x-8 gap-y-5 @2xl:grid-cols-2">
          {colours.map(([name, use]) => (
            <li key={name} className="flex items-center gap-4">
              <span
                aria-hidden
                className="size-14 shrink-0 rounded-full border"
                style={{ background: `var(--${name})` }}
              />
              <div className="min-w-0">
                <p>
                  <span className="font-medium">{readable(name)}</span>{' '}
                  <span className="text-muted-foreground">
                    {themeValue(theme, name)}
                  </span>
                </p>
                <p className="text-sm text-muted-foreground">{use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Text contrast">
        <p className="max-w-prose">Each pair needs at least 4.5:1.</p>
        <ul className="grid grid-cols-1 gap-3 @lg:grid-cols-2 @3xl:grid-cols-3">
          {textPairs.map(([text, background]) => (
            <li
              key={`${text} ${background}`}
              className="flex items-baseline justify-between gap-4 rounded-control border px-4 py-3"
              style={{
                color: `var(--${text})`,
                background: `var(--${background})`,
              }}
            >
              <span>
                {readable(text)} on {readable(background).toLowerCase()}
              </span>
              <span className="font-semibold">{ratio(text, background)}:1</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Edge contrast">
        <p className="max-w-prose">
          Edges, icons, the focus outline and the main button need at least 3:1.
        </p>
        <ul className="grid grid-cols-1 gap-3 @lg:grid-cols-2 @3xl:grid-cols-3">
          {interfacePairs.map(([edge, background]) => (
            <li
              key={`${edge} ${background}`}
              className="flex items-baseline justify-between gap-4 rounded-control border-3 px-4 py-3"
              style={{
                borderColor: `var(--${edge})`,
                background: `var(--${background})`,
              }}
            >
              <span>
                {readable(edge)} on {readable(background).toLowerCase()}
              </span>
              <span className="font-semibold">{ratio(edge, background)}:1</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
