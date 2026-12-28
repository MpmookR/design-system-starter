import { CheckIcon } from 'lucide-react'

import { cn } from '@/lib/cn'

import type { StepStatus } from './types'

interface StepMarkerProps {
  status: StepStatus
  number: number
  isCurrent: boolean
}

/** A number, a tick or "!". The shape changes as well as the colour. */
export function StepMarker({ status, number, isCurrent }: StepMarkerProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid size-8 shrink-0 place-items-center rounded-full border bg-surface font-semibold text-foreground transition-colors',
        status === 'done' &&
          'border-primary bg-primary text-primary-foreground',
        status === 'attention' && 'bg-attention text-attention-foreground',
        isCurrent &&
          status !== 'attention' &&
          'border-border bg-current-step text-current-step-foreground',
      )}
    >
      {status === 'attention' && '!'}
      {status === 'done' && !isCurrent && <CheckIcon className="size-5" />}
      {(status === 'todo' || (status === 'done' && isCurrent)) && number}
    </span>
  )
}
