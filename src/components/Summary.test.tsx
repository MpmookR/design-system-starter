import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from 'vitest-axe'

import { Summary, SummaryRow } from './Summary'

test('shows the total while closed, and opens the list from the keyboard', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <Summary title="Your order" detail="2 items" total="£27.50">
      <SummaryRow label="Gift card" value="£25.00" />
      <SummaryRow label="Total" value="£27.50" isTotal />
    </Summary>,
  )
  const toggle = screen.getByRole('button', {
    name: 'Your order 2 items £27.50',
  })
  const list = document.getElementById(toggle.getAttribute('aria-controls')!)
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  expect(list).toHaveAttribute('inert')
  await user.tab()
  await user.keyboard('{Enter}')
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  expect(list).not.toHaveAttribute('inert')
  expect(toggle).toHaveFocus()
  expect(await axe(container)).toHaveNoViolations()
})
