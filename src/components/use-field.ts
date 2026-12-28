import { type ChangeEvent, useState } from 'react'

/** Returns a message when the value is wrong, or nothing when it's fine. */
export type Validate = (value: string) => string | undefined

/**
 * Decides when an error shows: after someone leaves the field, never while they
 * type for the first time. Once shown, it updates as they correct it.
 */
export function useField(validate: Validate, initialValue = '') {
  const [value, setValue] = useState(initialValue)
  const [isRevealed, setIsRevealed] = useState(false)
  const message = validate(value)

  return {
    value,
    isValid: !message,
    /** Shows the error now, such as when someone presses Next. */
    reveal: () => setIsRevealed(true),
    /** Spread onto a TextField. */
    fieldProps: {
      value,
      error: isRevealed ? message : undefined,
      onChange: (event: ChangeEvent<HTMLInputElement>) =>
        setValue(event.target.value),
      onBlur: () => setIsRevealed(true),
    },
  }
}
