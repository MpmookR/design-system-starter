import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from 'vitest-axe'

import { DemoPage } from './DemoPage'
import { validateAmount, validateEmail } from './gift-order'

test('the gift amount has a lowest and highest value', () => {
  expect(validateAmount('10')).toBeUndefined()
  expect(validateAmount('500')).toBeUndefined()
  for (const value of ['', '9', '501', '10.5', '-20', 'ten'])
    expect(validateAmount(value)).toBeTruthy()
})

test('an email needs a full address', () => {
  expect(validateEmail('sam@example.com')).toBeUndefined()
  expect(validateEmail('sam@example')).toBeTruthy()
})

test('Next explains what is missing, then moves on', async () => {
  const user = userEvent.setup()
  const { container } = render(<DemoPage />)
  const amount = screen.getByRole('textbox', { name: 'Gift amount' })
  await user.click(screen.getByRole('button', { name: 'Next' }))
  await waitFor(() => expect(amount).toHaveFocus())
  expect(amount).toBeInvalid()
  await user.type(amount, '25')
  await user.click(screen.getByRole('button', { name: 'Next' }))
  const heading = await screen.findByRole(
    'heading',
    { name: 'Who is it for?' },
    { timeout: 3000 },
  )
  await waitFor(() => expect(heading).toHaveFocus())
  expect(await axe(container)).toHaveNoViolations()
})

test('the theme setting changes the whole page', async () => {
  render(<DemoPage />)
  await userEvent.click(screen.getByRole('radio', { name: 'Plain' }))
  expect(document.documentElement).toHaveAttribute('data-theme', 'plain')
})
