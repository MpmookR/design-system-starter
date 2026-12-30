import { MinusIcon, PlusIcon } from 'lucide-react'
import { type ComponentType, useRef } from 'react'

import { cn } from '@/lib/cn'

import { Button } from './Button'
import { Card } from './Card'

export interface ProductDetail {
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  label: string
}

interface ProductCardProps {
  name: string
  /** The product's own page. The name is the link, and the whole card opens it. */
  href?: string
  imageSrc: string
  /** Leave it out if the name already says what the picture shows. */
  imageAlt?: string
  /**
   * `cover` fills the space and trims the edges. `contain` shows all of it on
   * the theme's tint, for a product with a clear background.
   */
  imageFit?: 'cover' | 'contain'
  description?: string
  /** The one fact people compare, such as "Intensity 9/13". */
  highlight?: string
  details?: ProductDetail[]
  price: string
  /** What the price covers, such as "£4.50 per sleeve (10 pods)". */
  priceNote?: string
  /** How many are in the basket. */
  quantity: number
  onQuantityChange: (quantity: number) => void
  /** While the basket is saving. More presses are ignored. */
  isLoading?: boolean
  /** Fades the picture, says so in words and takes the buttons away. */
  isSoldOut?: boolean
  /** Fits the name into the page's outline. */
  headingLevel?: 2 | 3 | 4
  className?: string
}

/** A product to compare, open and add. Put several in a CardGrid. */
export function ProductCard({
  name,
  href,
  imageSrc,
  imageAlt = '',
  imageFit = 'cover',
  description,
  highlight,
  details = [],
  price,
  priceNote,
  quantity,
  onQuantityChange,
  isLoading = false,
  isSoldOut = false,
  headingLevel = 3,
  className,
}: ProductCardProps) {
  const Heading = `h${headingLevel}` as const
  const addButton = useRef<HTMLButtonElement>(null)

  const removeOne = () => {
    if (isLoading) return
    // The minus button goes with the last one, so focus needs somewhere to be.
    if (quantity === 1) addButton.current?.focus()
    onQuantityChange(quantity - 1)
  }

  return (
    <Card
      className={cn(
        'group relative flex h-full flex-col overflow-hidden p-0',
        className,
      )}
    >
      <div className={cn('border-b', !isSoldOut && 'bg-selected')}>
        <img
          src={imageSrc}
          alt={imageAlt}
          className={cn(
            'aspect-square w-full',
            imageFit === 'cover' ? 'object-cover' : 'object-contain p-6',
            isSoldOut && 'opacity-45 grayscale',
          )}
        />
      </div>
      <div className="flex grow flex-col gap-6 p-5 wrap-anywhere">
        <div className="grid gap-1.5">
          <Heading className="text-xl font-semibold">
            {href ? (
              <a
                href={href}
                className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
              >
                {name}
              </a>
            ) : (
              name
            )}
          </Heading>
          {isSoldOut && (
            // Sits on the picture, but is read out after the name.
            <p className="pointer-events-none absolute top-4 left-4 rounded-full border bg-surface px-3.5 py-1 font-medium">
              Sold out
            </p>
          )}
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
          {highlight && (
            <p
              className={cn(
                'font-medium',
                isSoldOut ? 'text-muted-foreground' : 'text-primary',
              )}
            >
              {highlight}
            </p>
          )}
          {details.length > 0 && (
            <ul className="mt-1 grid gap-1.5 text-sm text-muted-foreground">
              {details.map(({ Icon, label }) => (
                <li key={label} className="flex items-start gap-2">
                  <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
                  <span className="min-w-0">{label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-auto grid grid-cols-1 gap-1">
          <div className="flex min-h-12 flex-wrap items-center gap-3">
            <p
              className={cn(
                'grow basis-20 text-xl font-semibold',
                isSoldOut && 'text-muted-foreground',
              )}
            >
              {price}
            </p>
            {!isSoldOut && (
              // Above the link that covers the card.
              <div className="relative z-10 flex items-center">
                {quantity > 0 && (
                  <>
                    <Button
                      variant="secondary"
                      size="icon"
                      aria-label={`Remove one ${name}`}
                      onClick={removeOne}
                    >
                      <MinusIcon aria-hidden />
                    </Button>
                    <span
                      aria-hidden
                      className="min-w-9 px-1 text-center font-semibold tabular-nums"
                    >
                      {quantity}
                    </span>
                  </>
                )}
                <Button
                  // Keeps focus while the minus button comes and goes.
                  key="add"
                  ref={addButton}
                  size="icon"
                  aria-label={`Add ${name}`}
                  isLoading={isLoading}
                  loadingLabel="Updating"
                  onClick={() => onQuantityChange(quantity + 1)}
                >
                  <PlusIcon aria-hidden />
                </Button>
              </div>
            )}
          </div>
          {priceNote && (
            <p className="text-sm text-muted-foreground">{priceNote}</p>
          )}
          <p role="status" className="sr-only">
            {quantity > 0 && `${quantity} ${name} in your basket`}
          </p>
        </div>
      </div>
    </Card>
  )
}
