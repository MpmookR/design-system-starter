import { UserRoundIcon } from 'lucide-react'
import { type ComponentProps, useState } from 'react'

import { CardGrid, ProductCard } from '@/components'

import giftCard from './gift-card.webp'

const SAVING_MS = 1000

export function ProductExample() {
  return (
    <CardGrid>
      <GiftCard
        name="Small gift card"
        description="Your personalised art on silk"
        price="£10"
      />
      <GiftCard
        name="Medium gift card"
        description="Your personalised art on silk, or a head start on something bigger"
        price="£25"
        isSlow
      />
      <GiftCard
        name="Large gift card"
        description="Your personalised art on silk"
        price="£50"
        isSoldOut
      />
    </CardGrid>
  )
}

interface GiftCardProps extends Pick<
  ComponentProps<typeof ProductCard>,
  'name' | 'description' | 'price' | 'isSoldOut'
> {
  /** Takes a moment to save, to show the loading state. */
  isSlow?: boolean
}

function GiftCard({ isSlow = false, ...product }: GiftCardProps) {
  const [quantity, setQuantity] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const change = (next: number) => {
    if (!isSlow) return setQuantity(next)
    setIsLoading(true)
    setTimeout(() => {
      setQuantity(next)
      setIsLoading(false)
    }, SAVING_MS)
  }

  return (
    <ProductCard
      {...product}
      href="#gift-order"
      imageSrc={giftCard}
      highlight="Sent by email"
      details={[{ Icon: UserRoundIcon, label: 'Made out to them by name' }]}
      priceNote="For one gift card"
      quantity={quantity}
      onQuantityChange={change}
      isLoading={isLoading}
    />
  )
}
