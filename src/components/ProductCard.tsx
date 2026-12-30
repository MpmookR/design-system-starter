import { PlusIcon } from 'lucide-react'
import type { ComponentType } from 'react'

import { cn } from '@/lib/cn'

import { Button } from './Button'
import { Card } from './Card'

export interface ProductDetail {
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  label: string
}

interface ProductCardProps {
  name: string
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
  onAdd: () => void
  /** Fits the name into the page's outline. */
  headingLevel?: 2 | 3 | 4
  className?: string
}

/** A product to compare and add. In a row, the prices line up at the bottom. */
export function ProductCard({
  name,
  imageSrc,
  imageAlt = '',
  imageFit = 'cover',
  description,
  highlight,
  details = [],
  price,
  priceNote,
  onAdd,
  headingLevel = 3,
  className,
}: ProductCardProps) {
  const Heading = `h${headingLevel}` as const

  return (
    <Card className={cn('flex flex-col overflow-hidden p-0', className)}>
      <img
        src={imageSrc}
        alt={imageAlt}
        className={cn(
          'aspect-square w-full border-b bg-selected',
          imageFit === 'cover' ? 'object-cover' : 'object-contain p-6',
        )}
      />
      <div className="flex grow flex-col gap-8 p-5 wrap-anywhere">
        <div className="grid gap-1.5">
          <Heading className="text-xl font-semibold">{name}</Heading>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
          {highlight && <p className="font-medium text-primary">{highlight}</p>}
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
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 grow basis-32">
            <p className="text-xl font-semibold">{price}</p>
            {priceNote && (
              <p className="text-sm text-muted-foreground">{priceNote}</p>
            )}
          </div>
          <Button
            aria-label={`Add ${name}`}
            className="size-12 shrink-0 p-0"
            onClick={onAdd}
          >
            <PlusIcon aria-hidden className="size-6" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
