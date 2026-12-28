import { type ComponentProps, useId } from 'react'

import { cn } from '@/lib/cn'

interface CheckboxProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'aria-describedby'
> {
  label: string
  /** One short line, such as what ticking it means. */
  hint?: string
}

/** One yes or no choice. The label can be pressed too. */
export function Checkbox({ label, hint, className, ...props }: CheckboxProps) {
  const id = useId()
  const hintId = `${id}-hint`

  return (
    <div className={cn('relative flex min-h-11 gap-3 py-2.5', className)}>
      <input
        id={id}
        type="checkbox"
        aria-describedby={hint && hintId}
        className="mt-0.5 size-5 shrink-0 cursor-pointer accent-primary disabled:cursor-not-allowed"
        {...props}
      />
      <div>
        {/* Stretched over the whole row, so it's easy to press. */}
        <label
          htmlFor={id}
          className="cursor-pointer font-medium after:absolute after:inset-0"
        >
          {label}
        </label>
        {hint && (
          <p id={hintId} className="text-sm text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
    </div>
  )
}
