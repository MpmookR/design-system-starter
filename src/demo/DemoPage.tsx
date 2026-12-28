import { useEffect, useState } from 'react'

import { ComponentStates } from './ComponentStates'
import { GiftOrder } from './GiftOrder'
import { OptionGroup } from './OptionGroup'

const themes = [
  { value: 'signature', label: 'Signature' },
  { value: 'plain', label: 'Plain' },
] as const
const corners = [
  { value: 'pill', label: 'Pill' },
  { value: 'smooth', label: 'Smooth' },
] as const
const textSizes = [
  { value: '100%', label: '100%' },
  { value: '200%', label: '200%' },
] as const
const widths = [
  { value: '390px', label: 'Phone, 390px' },
  { value: '820px', label: 'iPad, 820px' },
  { value: '1180px', label: 'Desktop, 1180px' },
] as const

type Value<Options extends readonly { value: string }[]> =
  Options[number]['value']

export function DemoPage() {
  const [theme, setTheme] = useState<Value<typeof themes>>('signature')
  const [corner, setCorner] = useState<Value<typeof corners>>('pill')
  const [textSize, setTextSize] = useState<Value<typeof textSizes>>('100%')
  const [width, setWidth] = useState<Value<typeof widths>>('390px')

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.dataset.corners = corner
    root.style.fontSize = textSize
  }, [theme, corner, textSize])

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-4 py-10 sm:px-8">
      <header className="grid gap-8">
        <div className="grid gap-3">
          <h1 className="font-heading text-4xl leading-tight font-semibold text-balance md:text-5xl">
            Design system starter
          </h1>
          <p className="max-w-prose text-lg text-muted-foreground">
            A text field, a button, steps and smooth corners. Change the theme
            to see the same parts in another brand.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-10 gap-y-6">
          <OptionGroup
            legend="Theme"
            name="theme"
            options={[...themes]}
            value={theme}
            onChange={setTheme}
          />
          <OptionGroup
            legend="Field and button corners"
            name="corners"
            options={[...corners]}
            value={corner}
            onChange={setCorner}
          />
          <OptionGroup
            legend="Text size"
            name="text-size"
            options={[...textSizes]}
            value={textSize}
            onChange={setTextSize}
          />
        </div>
      </header>

      <main className="grid grid-cols-1 gap-16">
        <section className="grid grid-cols-1 gap-6">
          <h2 className="font-heading text-3xl font-semibold">Screen sizes</h2>
          <OptionGroup
            legend="Preview width"
            name="width"
            options={[...widths]}
            value={width}
            onChange={setWidth}
          />
          {/* Never wider than the page, so nothing scrolls sideways. */}
          <div
            className="max-w-full rounded-card border p-4 sm:p-8"
            style={{ width }}
          >
            <GiftOrder />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8">
          <h2 className="font-heading text-3xl font-semibold">The parts</h2>
          <ComponentStates />
        </section>
      </main>
    </div>
  )
}
