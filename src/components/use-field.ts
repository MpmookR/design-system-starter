import { type ChangeEvent, useState } from 'react'

/** Returns a message when the value is wrong, or nothing when it's fine. */
export type Validate = (value: string) => string | undefined

/**
 * Decides when an error shows: after someone leaves a field with something
 * wrong in it, never while they type for the first time. An empty field isn't
 * wrong until they try to go on. Once shown, it updates as they correct it.
 */
export function useField(
  validate: Validate,
  initialValue = '',
  /** Tidies the value, such as adding spaces to a card number. */
  format = (value: string) => value,
) {
  const [value, setValue] = useState(initialValue)
  const [hasLeft, setHasLeft] = useState(false)
  const [isRevealed, setIsRevealed] = useState(false)
  const message = validate(value)
  const showsError = isRevealed || (hasLeft && value.trim() !== '')

  return {
    value,
    isValid: !message,
    /** Shows the error now, such as when someone presses Next. */
    reveal: () => setIsRevealed(true),
    /** Spread onto a TextField. */
    fieldProps: {
      value,
      error: showsError ? message : undefined,
      onChange: ({ target }: ChangeEvent<HTMLInputElement>) => {
        // Tidying mid-value would throw the caret to the end, so that waits.
        const isAtEnd = target.selectionStart === target.value.length
        setValue(isAtEnd ? format(target.value) : target.value)
      },
      onBlur: () => {
        setValue(format(value))
        if (value.trim() !== '') setHasLeft(true)
      },
    },
  }
}
