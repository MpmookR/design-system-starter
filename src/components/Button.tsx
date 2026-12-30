import { cva, type VariantProps } from 'class-variance-authority'
import { LoaderCircleIcon } from 'lucide-react'
import type { ComponentProps, MouseEvent } from 'react'

import { cn } from '@/lib/cn'

/** Exported so a link can look like a button and still be a link. */
export const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-control border border-transparent py-2 text-center font-medium transition-[background-color,box-shadow,translate] select-none disabled:cursor-not-allowed disabled:active:translate-y-0 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground shadow-edge hover:bg-primary-hover active:translate-y-0.5 active:shadow-none motion-reduce:active:translate-y-0',
        secondary: 'border-border bg-surface hover:bg-selected',
        ghost: 'hover:bg-selected',
      },
      size: {
        md: 'min-h-11 px-5',
        lg: 'min-h-12 px-6',
        /**
         * For an icon alone. Give the button an aria-label. In px, so a row of
         * them still fits a phone when text is enlarged. The icon still grows.
         */
        icon: 'size-[48px] shrink-0 p-0',
      },
      isQuiet: {
        true: 'border-transparent bg-disabled text-disabled-foreground shadow-none hover:bg-disabled',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export interface ButtonProps
  extends
    Omit<ComponentProps<'button'>, 'aria-disabled'>,
    Omit<VariantProps<typeof buttonVariants>, 'isQuiet'> {
  /** Looks inactive but can still be pressed, so it can explain what's missing. */
  isNotReady?: boolean
  /** Ignores presses but keeps focus, so keyboard users don't lose their place. */
  isLoading?: boolean
  /** Replaces the label while loading, and is read out. */
  loadingLabel?: string
}

export function Button({
  variant,
  size,
  isNotReady = false,
  isLoading = false,
  loadingLabel = 'Loading',
  type = 'button',
  disabled,
  className,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    // Also stops a submit button from sending its form twice.
    if (isLoading) event.preventDefault()
    else onClick?.(event)
  }

  return (
    <>
      <button
        type={type}
        disabled={disabled}
        aria-disabled={isNotReady || isLoading || undefined}
        className={cn(
          buttonVariants({ variant, size, isQuiet: isNotReady || disabled }),
          isLoading && 'cursor-progress',
          className,
        )}
        onClick={handleClick}
        {...props}
      >
        {isLoading ? (
          <>
            <LoaderCircleIcon aria-hidden className="animate-spin" />
            {size !== 'icon' && loadingLabel}
          </>
        ) : (
          children
        )}
      </button>
      <span role="status" className="sr-only">
        {isLoading && loadingLabel}
      </span>
    </>
  )
}
