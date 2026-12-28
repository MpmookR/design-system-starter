import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from 'vitest-axe'

import { AddressFields } from './AddressFields'
import { useAddress, validatePostcode } from './use-address'

function Example() {
  const address = useAddress()
  return (
    <>
      <AddressFields address={address} purpose="billing" />
      <button onClick={address.reveal}>Pay</button>
    </>
  )
}

test('postcodes work with or without a space, in any case', () => {
  for (const value of ['SW1A 1AA', 'sw1a1aa', 'M1 1AE', 'CR2 6XH'])
    expect(validatePostcode(value)).toBeUndefined()
  for (const value of ['', 'SW1A', '12345'])
    expect(validatePostcode(value)).toBeTruthy()
})

test('shows what is missing, but never asks for the optional line', async () => {
  const { container } = render(<Example />)
  await userEvent.click(screen.getByRole('button', { name: 'Pay' }))
  const field = (name: string) => screen.getByRole('textbox', { name })
  expect(field('Address')).toBeInvalid()
  expect(field('Town or city')).toBeInvalid()
  expect(field('Postcode')).toBeInvalid()
  expect(field('Flat or floor (optional)')).toBeValid()
  expect(field('Postcode')).toHaveAttribute(
    'autocomplete',
    'billing postal-code',
  )
  expect(await axe(container)).toHaveNoViolations()
})
