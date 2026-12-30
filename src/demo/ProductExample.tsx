import { MailIcon, UserRoundIcon } from 'lucide-react'
import { useState } from 'react'

import { ProductCard } from '@/components'

import giftCard from './gift-card.webp'
import { giftLimits } from './gift-order'

export function ProductExample() {
  const [count, setCount] = useState(0)

  return (
    <div className="grid max-w-xs gap-3">
      <ProductCard
        name="Gift card"
        imageSrc={giftCard}
        description="Your personalised art on silk"
        highlight={`From £${giftLimits.lowest} to £${giftLimits.highest}`}
        details={[
          { Icon: MailIcon, label: 'Sent by email' },
          { Icon: UserRoundIcon, label: 'Made out to them by name' },
        ]}
        price="£25"
        priceNote="For one gift card"
        onAdd={() => setCount(count + 1)}
      />
      <p role="status" className="min-h-6">
        {count > 0 && `Gift card added. ${count} in your basket.`}
      </p>
    </div>
  )
}
