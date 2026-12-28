import { TriangleAlertIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { Card } from './Card'

interface WarningCardProps {
  /** What it's about, such as "Allergy". */
  title: string
  /** Fits the title into the page's outline. */
  headingLevel?: 2 | 3 | 4
  className?: string
  /** What someone needs to know, such as "Rubber accelerators". */
  children: ReactNode
}

/**
 * A card for something people must not miss. The icon says so without colour,
 * and its clear border shows up in Windows high contrast mode.
 */
export function WarningCard({
  title,
  headingLevel = 2,
  className,
  children,
}: WarningCardProps) {
  const Heading = `h${headingLevel}` as const

  return (
    <Card
      className={cn(
        'flex items-start gap-3 border-transparent bg-warning p-5',
        className,
      )}
    >
      <TriangleAlertIcon
        aria-hidden
        className="mt-0.5 size-5 shrink-0 text-warning-icon"
      />
      <div className="grid min-w-0 gap-1">
        <Heading className="font-semibold">
          <span className="sr-only">Warning: </span>
          {title}
        </Heading>
        {children}
      </div>
    </Card>
  )
}
