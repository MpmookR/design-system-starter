import { readdirSync, readFileSync } from 'node:fs'

import { describe, expect, test } from 'vitest'

import { contrast } from '@/lib/contrast'

const folder = `${process.cwd()}/src/theme`
const files = readdirSync(folder).filter((file) => file.endsWith('.css'))

/** Text on its background: WCAG 2.2 AA needs 4.5:1. */
const textPairs = [
  ['foreground', 'background'],
  ['foreground', 'surface'],
  ['foreground', 'selected'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'surface'],
  ['primary-foreground', 'primary'],
  ['primary-foreground', 'primary-hover'],
  ['current-foreground', 'current'],
  ['attention-foreground', 'attention'],
  ['danger', 'background'],
  ['danger', 'surface'],
  ['disabled-foreground', 'disabled'],
]

/** Edges and indicators: 3:1. */
const interfacePairs = [
  ['border', 'background'],
  ['border', 'surface'],
  ['ring', 'background'],
  ['ring', 'surface'],
  ['primary', 'background'],
  ['primary', 'surface'],
]

test('there is at least one theme to check', () => {
  expect(files.length).toBeGreaterThan(0)
})

describe.each(files)('%s', (file) => {
  const css = readFileSync(`${folder}/${file}`, 'utf8')
  const colour = (name: string) => {
    const value = css.match(new RegExp(`--${name}: (#[0-9a-f]{6});`, 'i'))?.[1]
    if (!value) throw new Error(`${file} needs --${name} as a #rrggbb colour`)
    return value
  }

  test.each(textPairs)('%s is readable on %s', (text, background) => {
    expect(contrast(colour(text), colour(background))).toBeGreaterThanOrEqual(
      4.5,
    )
  })

  test.each(interfacePairs)('%s is visible on %s', (edge, background) => {
    expect(contrast(colour(edge), colour(background))).toBeGreaterThanOrEqual(3)
  })
})
