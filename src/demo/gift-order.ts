import type { Validate } from '@/components'

export const giftLimits = { lowest: 10, highest: 500 }

export const validateAmount: Validate = (value) => {
  const { lowest, highest } = giftLimits
  const amount = Number(value)
  const isWholePounds = /^\d+$/.test(value.trim())
  if (!isWholePounds) return 'Enter an amount in whole pounds, such as 25'
  if (amount < lowest || amount > highest)
    return `Enter an amount from £${lowest} to £${highest}`
}

export const validateName: Validate = (value) =>
  value.trim() ? undefined : 'Enter their name, such as Sam'

export const validateEmail: Validate = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    ? undefined
    : 'Enter a full email address, such as sam@example.com'
