import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from 'vitest-axe'

import { Checkbox } from './Checkbox'

test('its label ticks it, and its hint describes it', async () => {
  const { container } = render(
    <Checkbox label="Same as delivery address" hint="12 High Street" />,
  )
  const checkbox = screen.getByRole('checkbox', {
    name: 'Same as delivery address',
  })
  expect(checkbox).toHaveAccessibleDescription('12 High Street')
  await userEvent.click(screen.getByText('Same as delivery address'))
  expect(checkbox).toBeChecked()
  expect(await axe(container)).toHaveNoViolations()
})
