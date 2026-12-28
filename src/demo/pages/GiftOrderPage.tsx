import { GiftOrder } from '../GiftOrder'
import { Section } from '../PageParts'
import { Preview } from '../Preview'

export function GiftOrderPage() {
  return (
    <Section title="Try the order">
      <Preview>
        <GiftOrder />
      </Preview>
    </Section>
  )
}
