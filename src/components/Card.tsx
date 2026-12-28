import type { ComponentProps } from 'react'

import { cn } from '@/lib/cn'

/** A bordered surface with the theme's smooth corner. */
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('rounded-card border bg-surface p-6', className)}
      {...props}
    />
  )
}
