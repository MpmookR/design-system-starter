import { cn } from '@/lib/cn'

import { StepMarker } from './StepMarker'
import type { StepsProps, StepStatus } from './types'

const statusText: Record<StepStatus, string> = {
  todo: '',
  done: ', done',
  attention: ', needs attention',
}

/** Every step, in order. Needs about 16rem of width. */
export function StepList({ steps, currentId, onSelect }: StepsProps) {
  return (
    <ol className="grid gap-2">
      {steps.map((step, index) => {
        const isCurrent = step.id === currentId
        return (
          <li key={step.id}>
            <button
              type="button"
              disabled={step.isLocked}
              aria-current={isCurrent ? 'step' : undefined}
              onClick={() => onSelect(step.id)}
              className={cn(
                'flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-control px-2 py-1.5 text-left hover:bg-selected disabled:cursor-not-allowed disabled:text-muted-foreground disabled:hover:bg-transparent',
                isCurrent && 'font-semibold',
              )}
            >
              <StepMarker
                status={step.status}
                number={index + 1}
                isCurrent={isCurrent}
              />
              <span>
                {step.label}
                <span className="sr-only">{statusText[step.status]}</span>
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}
