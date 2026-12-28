import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { Button } from './Button'

test('a button that is not ready can still be pressed', async () => {
  const onClick = vi.fn()
  render(
    <Button isNotReady onClick={onClick}>
      Next
    </Button>,
  )
  const button = screen.getByRole('button', { name: 'Next' })
  expect(button).toHaveAttribute('aria-disabled', 'true')
  await userEvent.click(button)
  expect(onClick).toHaveBeenCalledOnce()
})

test('while loading it keeps focus, says so and does not submit again', async () => {
  const onSubmit = vi.fn((event) => event.preventDefault())
  const form = (isLoading: boolean) => (
    <form onSubmit={onSubmit}>
      <Button type="submit" isLoading={isLoading} loadingLabel="Saving">
        Save
      </Button>
    </form>
  )
  const { rerender, container } = render(form(false))
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  rerender(form(true))
  const button = screen.getByRole('button', { name: 'Saving' })
  expect(button).toHaveFocus()
  expect(screen.getByRole('status')).toHaveTextContent('Saving')
  await userEvent.click(button)
  expect(onSubmit).toHaveBeenCalledOnce()
  expect(await axe(container)).toHaveNoViolations()
})
