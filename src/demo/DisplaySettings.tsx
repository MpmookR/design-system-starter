import { useEffect, useState } from 'react'

import { OptionGroup } from './OptionGroup'
import { type Theme, themes } from './theme-values'

const corners = [
  { value: 'pill', label: 'Pill' },
  { value: 'smooth', label: 'Smooth' },
] as const
const textSizes = [
  { value: '100%', label: '100%' },
  { value: '200%', label: '200%' },
] as const

interface DisplaySettingsProps {
  theme: Theme
  onThemeChange: (theme: Theme) => void
}

/** Changes the whole site, to see the same parts in another brand. */
export function DisplaySettings({
  theme,
  onThemeChange,
}: DisplaySettingsProps) {
  const [corner, setCorner] =
    useState<(typeof corners)[number]['value']>('pill')
  const [textSize, setTextSize] =
    useState<(typeof textSizes)[number]['value']>('100%')

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.dataset.corners = corner
    root.style.fontSize = textSize
  }, [theme, corner, textSize])

  return (
    <div className="flex flex-wrap gap-x-10 gap-y-6">
      <OptionGroup
        legend="Theme"
        name="theme"
        options={[...themes]}
        value={theme}
        onChange={onThemeChange}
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
  )
}
