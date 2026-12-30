import type { ComponentProps } from 'react'

import { cn } from '@/lib/cn'

/**
 * A bordered surface with the theme's smooth corner. It has 20px of space inside.
 * Use 16px around fields and steps, which bring space of their own.
 */
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('rounded-card border bg-surface p-5', className)}
      {...props}
    />
  )
}
