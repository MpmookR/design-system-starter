import { ChevronDownIcon } from 'lucide-react'
import { type ReactNode, useId, useState } from 'react'

import { cn } from '@/lib/cn'

import { Card } from './Card'

interface SummaryProps {
  title: string
  /** One short line under the title, such as "2 items". */
  detail?: string
  /** Always on show, so nobody has to open the list to see what they'll pay. */
  total: string
  /** Fits the title into the page's outline. */
  headingLevel?: 2 | 3 | 4
  isOpenAtFirst?: boolean
  /** SummaryRows. */
  children: ReactNode
}

/** What someone is paying for. The heading opens and closes the full list. */
export function Summary({
  title,
  detail,
  total,
  headingLevel = 2,
  isOpenAtFirst = false,
  children,
}: SummaryProps) {
  const [isOpen, setIsOpen] = useState(isOpenAtFirst)
  const listId = useId()
  const Heading = `h${headingLevel}` as const

  return (
    <Card className="p-0">
      <Heading>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full cursor-pointer flex-wrap items-center gap-x-4 gap-y-2 rounded-card p-5 text-left"
        >
          <span className="grid grow gap-1">
            <span className="font-heading text-xl font-semibold">{title}</span>{' '}
            {detail && (
              <span className="text-sm text-muted-foreground">{detail}</span>
            )}
          </span>{' '}
          <span className="flex items-center gap-3 font-semibold">
            {total}
            <ChevronDownIcon
              aria-hidden
              className={cn(
                'size-5 transition-transform',
                isOpen && 'rotate-180',
              )}
            />
          </span>
        </button>
      </Heading>

      <div
        id={listId}
        inert={!isOpen}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <dl className="mx-5 grid gap-3 border-t py-5">{children}</dl>
        </div>
      </div>
    </Card>
  )
}

interface SummaryRowProps {
  label: string
  value: string
  /** The last line, which adds up the others. */
  isTotal?: boolean
}

export function SummaryRow({ label, value, isTotal }: SummaryRowProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap justify-between gap-x-4',
        isTotal && 'border-t pt-3 font-semibold',
      )}
    >
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}
