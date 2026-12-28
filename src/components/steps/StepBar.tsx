import { ChevronDownIcon } from 'lucide-react'
import { useId, useRef, useState } from 'react'

import { cn } from '@/lib/cn'

import { Card } from '../Card'
import { StepList } from './StepList'
import type { StepsProps } from './types'

/** The narrow version: a progress bar that opens the same list. */
export function StepBar({ steps, currentId, onSelect }: StepsProps) {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const listId = useId()
  const index = steps.findIndex((step) => step.id === currentId)
  const position = index + 1
  const needsAttention = steps.some((step) => step.status === 'attention')

  const select = (id: string) => {
    setIsOpen(false)
    // The pressed step is about to disappear, so focus needs somewhere to go.
    toggle.current?.focus()
    onSelect(id)
  }

  return (
    <div>
      <button
        ref={toggle}
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen(!isOpen)}
        className="flex min-h-11 w-full cursor-pointer flex-wrap items-center gap-x-3 rounded-control py-2 text-left"
      >
        <span className="font-semibold">{steps[index]?.label}</span>
        <span className="ml-auto flex items-center gap-2">
          {needsAttention && (
            <>
              <span
                aria-hidden
                className="grid size-5 place-items-center rounded-full border bg-attention text-sm font-semibold text-attention-foreground"
              >
                !
              </span>
              <span className="sr-only">A step needs attention.</span>
            </>
          )}
          Step {position} of {steps.length}
          <ChevronDownIcon
            aria-hidden
            className={cn(
              'size-5 transition-transform',
              isOpen && 'rotate-180',
            )}
          />
        </span>
      </button>

      {/* Decorative: the text above says the same thing. */}
      <div
        aria-hidden
        className="mt-1 h-3 overflow-hidden rounded-full border bg-surface"
      >
        <div
          className="h-full origin-left bg-primary transition-transform duration-500"
          style={{ transform: `scaleX(${position / steps.length})` }}
        />
      </div>

      <div
        id={listId}
        inert={!isOpen}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <Card className="mt-3 p-4">
            <StepList steps={steps} currentId={currentId} onSelect={select} />
          </Card>
        </div>
      </div>
    </div>
  )
}
