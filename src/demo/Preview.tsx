import { type ReactNode, useState } from 'react'

import { OptionGroup } from './OptionGroup'

const widths = [
  { value: '390px', label: 'Phone, 390px' },
  { value: '820px', label: 'iPad, 820px' },
  { value: '100%', label: 'Full width' },
] as const

/** Shows a pattern in a frame, at the width someone picks. */
export function Preview({ children }: { children: ReactNode }) {
  const [width, setWidth] = useState<(typeof widths)[number]['value']>('390px')

  return (
    <>
      <OptionGroup
        legend="Preview width"
        name="width"
        options={[...widths]}
        value={width}
        onChange={setWidth}
      />
      {/* Never wider than the page, so nothing scrolls sideways. Its padding shrinks
          when text is enlarged on a phone, to leave room for the content. */}
      <div
        className="max-w-full rounded-card border p-[min(1rem,4cqi)]"
        style={{ width }}
      >
        {children}
      </div>
    </>
  )
}
