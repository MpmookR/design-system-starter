import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { StepBar } from './StepBar'
import { StepList } from './StepList'
import type { Step } from './types'

const steps: Step[] = [
  { id: 'gift', label: 'Gift', status: 'done' },
  { id: 'person', label: 'Person', status: 'attention' },
  { id: 'check', label: 'Check', status: 'todo' },
  { id: 'pay', label: 'Pay', status: 'todo', isLocked: true },
]

test('the list says what is current, done, unfinished and locked', async () => {
  const onSelect = vi.fn()
  const { container } = render(
    <StepList steps={steps} currentId="check" onSelect={onSelect} />,
  )
  expect(screen.getByRole('button', { name: 'Check' })).toHaveAttribute(
    'aria-current',
    'step',
  )
  expect(screen.getByRole('button', { name: 'Pay' })).toBeDisabled()
  expect(
    screen.getByRole('button', { name: 'Person, needs attention' }),
  ).toBeEnabled()
  await userEvent.click(screen.getByRole('button', { name: 'Gift, done' }))
  expect(onSelect).toHaveBeenCalledWith('gift')
  expect(await axe(container)).toHaveNoViolations()
})

test('the bar opens the list, then closes and takes focus back', async () => {
  const onSelect = vi.fn()
  const { container } = render(
    <StepBar steps={steps} currentId="check" onSelect={onSelect} />,
  )
  const toggle = screen.getByRole('button', { name: /Step 3 of 4/ })
  const list = document.getElementById(toggle.getAttribute('aria-controls')!)
  expect(list).toHaveAttribute('inert')
  await userEvent.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  expect(list).not.toHaveAttribute('inert')
  expect(await axe(container)).toHaveNoViolations()
  await userEvent.click(screen.getByRole('button', { name: 'Gift, done' }))
  expect(onSelect).toHaveBeenCalledWith('gift')
  expect(toggle).toHaveFocus()
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
})
