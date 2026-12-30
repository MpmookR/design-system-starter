import { Children, type ComponentProps } from 'react'

import { cn } from '@/lib/cn'

/**
 * Cards of equal height, with as many in a row as fit. It's a list, so screen
 * readers say how many there are.
 */
export function CardGrid({
  className,
  children,
  ...props
}: ComponentProps<'ul'>) {
  return (
    <ul
      className={cn(
        'grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-6',
        className,
      )}
      {...props}
    >
      {Children.map(children, (card) => (
        <li className="min-w-0">{card}</li>
      ))}
    </ul>
  )
}
