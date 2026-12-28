import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from 'vitest-axe'

import {
  formatCardNumber,
  formatExpiry,
  validateCardNumber,
  validateExpiry,
  validateSecurityCode,
} from './card-rules'
import { CardDetails } from './CardDetails'
import { useCardDetails } from './use-card-details'

function Example() {
  return <CardDetails card={useCardDetails()} />
}

test('card numbers are grouped as printed', () => {
  expect(formatCardNumber('4242-42424242 4242')).toBe('4242 4242 4242 4242')
  expect(formatCardNumber('378282246310005')).toBe('3782 822463 10005')
})

test('expiry dates are written the same way however they arrive', () => {
  for (const value of ['0429', '4/29', '04/2029', '04 / 29'])
    expect(formatExpiry(value)).toBe('04/29')
  expect(formatExpiry('04/')).toBe('04')
})

test('a card number needs its full length and check digit', () => {
  expect(validateCardNumber('4242 4242 4242 4242')).toBeUndefined()
  expect(validateCardNumber('3782 822463 10005')).toBeUndefined()
  expect(validateCardNumber('4242 4242')).toMatch(/full number/)
  expect(validateCardNumber('4242 4242 4242 4243')).toMatch(/typing mistake/)
})

test('a card works until the end of its month', () => {
  expect(validateExpiry('04/29', new Date(2029, 3, 30))).toBeUndefined()
  expect(validateExpiry('04/29', new Date(2029, 4, 1))).toMatch(/expired/)
  expect(validateExpiry('20/32')).toMatch(/from 01 to 12/)
  expect(validateExpiry('04')).toMatch(/month and year/)
})

test('the security code is longer for Amex', () => {
  expect(validateSecurityCode('123', '4242')).toBeUndefined()
  expect(validateSecurityCode('123', '3782')).toMatch(/4 digits/)
  expect(validateSecurityCode('1234', '3782')).toBeUndefined()
})

test('asks in the order people read their card', () => {
  render(<Example />)
  expect(
    screen
      .getAllByRole<HTMLInputElement>('textbox')
      .map((field) => field.labels?.[0].textContent),
  ).toEqual(['Name on card', 'Card number', 'Expiry date', 'Security code'])
})

test('the security code example gets longer for Amex', async () => {
  render(<Example />)
  const code = screen.getByRole('textbox', { name: 'Security code' })
  expect(code).toHaveAttribute('placeholder', '123')
  await userEvent.type(
    screen.getByRole('textbox', { name: 'Card number' }),
    '37',
  )
  expect(code).toHaveAttribute('placeholder', '1234')
})

test('formats while typing, and leaves the caret alone mid-number', async () => {
  const user = userEvent.setup()
  const { container } = render(<Example />)
  const number = screen.getByRole<HTMLInputElement>('textbox', {
    name: 'Card number',
  })
  await user.type(number, '42424242')
  expect(number).toHaveValue('4242 4242')
  await user.type(number, '9', {
    initialSelectionStart: 2,
    initialSelectionEnd: 2,
  })
  expect(number.selectionStart).toBe(3)
  await user.tab()
  expect(number).toHaveValue('4294 2424 2')
  expect(number).toBeInvalid()
  expect(await axe(container)).toHaveNoViolations()
})
