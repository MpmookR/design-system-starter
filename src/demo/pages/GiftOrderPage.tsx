import { useState } from 'react'

import { GiftOrder } from '../GiftOrder'
import { OptionGroup } from '../OptionGroup'
import { Section } from '../PageParts'

const widths = [
  { value: '390px', label: 'Phone, 390px' },
  { value: '820px', label: 'iPad, 820px' },
  { value: '100%', label: 'Full width' },
] as const

export function GiftOrderPage() {
  const [width, setWidth] = useState<(typeof widths)[number]['value']>('390px')

  return (
    <Section title="Try the order">
      <OptionGroup
        legend="Preview width"
        name="width"
        options={[...widths]}
        value={width}
        onChange={setWidth}
      />
      {/* Never wider than the page, so nothing scrolls sideways. */}
      <div className="max-w-full rounded-card border p-4" style={{ width }}>
        <GiftOrder />
      </div>
    </Section>
  )
}
