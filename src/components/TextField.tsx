import { CircleAlertIcon } from 'lucide-react'
import { type ComponentProps, type ReactNode, useId } from 'react'

import { cn } from '@/lib/cn'

export interface TextFieldProps extends Omit<
  ComponentProps<'input'>,
  'prefix' | 'aria-invalid' | 'aria-describedby'
> {
  label: string
  /** One short line, such as the format or the limits. */
  hint?: string
  error?: string
  /** Text before the value, such as £. */
  prefix?: string
  /** An icon or small button after the value. */
  suffix?: ReactNode
}

/** Keeps a label, hint, input and error tied together for screen readers. */
export function TextField({
  id,
  label,
  hint,
  error,
  prefix,
  suffix,
  disabled,
  className,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const hintId = `${fieldId}-hint`
  const prefixId = `${fieldId}-prefix`
  const errorId = `${fieldId}-error`
  const describedBy = [prefix && prefixId, hint && hintId, error && errorId]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={className}>
      {/* Text starts 16px in, level with the text in the field. */}
      <label htmlFor={fieldId} className="mb-2 block px-4 font-medium">
        {label}
      </label>

      <div
        className={cn(
          'flex min-h-11 items-center gap-2 rounded-control border bg-surface px-4 has-[input:focus-visible]:focus-outline',
          error && 'border-danger inset-ring inset-ring-danger',
          disabled && 'bg-disabled text-disabled-foreground',
        )}
      >
        {prefix && (
          <span id={prefixId} className="text-muted-foreground">
            {prefix}
          </span>
        )}
        <input
          id={fieldId}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          // 16px text at every width: iPhones zoom the page in on anything smaller.
          className="w-full min-w-0 flex-1 self-stretch bg-transparent py-2 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
          {...inputProps}
        />
        {suffix}
      </div>

      {/* Stays when an error shows below it, because it often holds the limits. */}
      {hint && (
        <p id={hintId} className="mt-2 px-4 text-sm text-muted-foreground">
          {hint}
        </p>
      )}

      {/* Always on the page, so screen readers notice when a message arrives. */}
      <div aria-live="polite">
        {error && (
          <p
            id={errorId}
            className="mt-2 flex items-start gap-2 px-4 text-danger"
          >
            <CircleAlertIcon aria-hidden className="mt-1 size-4 shrink-0" />
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
