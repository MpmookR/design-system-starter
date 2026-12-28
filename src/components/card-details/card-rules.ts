import type { Validate } from '../use-field'

const digitsOf = (value: string) => value.replace(/\D/g, '')
export const isAmex = (number: string) => /^3[47]/.test(digitsOf(number))

/** Groups digits as they're printed: 4-4-4-4, or 4-6-5 for Amex. */
export function formatCardNumber(value: string) {
  const digits = digitsOf(value)
  const groups = isAmex(digits)
    ? [digits.slice(0, 4), digits.slice(4, 10), digits.slice(10, 15)]
    : (digits.slice(0, 19).match(/\d{1,4}/g) ?? [])
  return groups.filter(Boolean).join(' ')
}

/** Writes 1226, 12/2026 or 12 / 26 as 12/26. */
export function formatExpiry(value: string) {
  const digits = digitsOf(value.replace(/^\s*(\d)\s*\//, '0$1/'))
  const year = digits.length >= 6 ? digits.slice(4, 6) : digits.slice(2, 4)
  return year ? `${digits.slice(0, 2)}/${year}` : digits
}

export const formatSecurityCode = (value: string) => digitsOf(value).slice(0, 4)

export const validateCardNumber: Validate = (value) => {
  const digits = digitsOf(value)
  const isRightLength = isAmex(digits)
    ? digits.length === 15
    : digits.length >= 13 && digits.length <= 19
  if (!isRightLength)
    return 'Enter the full number, such as 1234 1234 1234 1234'
  if (!passesLuhn(digits)) return 'Check the card number for a typing mistake'
}

/** Cards work until the end of the month printed on them. */
export function validateExpiry(value: string, today = new Date()) {
  const [, month, year] = value.match(/^(0[1-9]|1[0-2])\/(\d\d)$/) ?? []
  if (/^\d\d\/\d\d$/.test(value) && !month)
    return 'Enter a month from 01 to 12, such as 04/29'
  if (!month) return 'Enter the month and year, such as 04/29'
  const firstDayAfter = new Date(2000 + Number(year), Number(month), 1)
  if (firstDayAfter <= today) return 'This card has expired. Try another card'
}

export function validateSecurityCode(value: string, cardNumber: string) {
  const length = isAmex(cardNumber) ? 4 : 3
  if (!new RegExp(`^\\d{${length}}$`).test(value))
    return length === 4
      ? 'Enter the 4 digits on the front of the card'
      : 'Enter the 3 digits on the back of the card'
}

export const validateCardName: Validate = (value) =>
  value.trim() ? undefined : 'Enter the name on the card'

/** The check digit every card number ends with, which catches most typos. */
function passesLuhn(digits: string) {
  const sum = [...digits].reverse().reduce((total, character, index) => {
    const digit = Number(character) * (index % 2 ? 2 : 1)
    return total + (digit > 9 ? digit - 9 : digit)
  }, 0)
  return sum % 10 === 0
}
