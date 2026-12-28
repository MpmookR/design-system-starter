import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, test } from 'vitest'
import { axe } from 'vitest-axe'

import { Overlay } from './Overlay'

function Example() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <button onClick={() => setIsOpen(true)}>See details</button>
      <Overlay
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        label="Product details"
        title="Disposable gloves"
      >
        <p>Box of 100</p>
      </Overlay>
    </>
  )
}

const openIt = () =>
  userEvent.click(screen.getByRole('button', { name: 'See details' }))
const dialog = () => screen.queryByRole('dialog', { name: 'Disposable gloves' })

test('opens with focus on its title, and closes from its button', async () => {
  const { container } = render(<Example />)
  expect(dialog()).toBeNull()
  await openIt()
  expect(dialog()).toBeVisible()
  expect(screen.getByRole('heading', { level: 2 })).toHaveFocus()
  expect(await axe(container)).toHaveNoViolations()
  await userEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(dialog()).toBeNull()
})

test('closes from a press outside, but not from a drag that ends there', async () => {
  render(<Example />)
  await openIt()
  fireEvent.pointerDown(screen.getByText('Box of 100'))
  fireEvent.click(dialog()!)
  expect(dialog()).toBeVisible()
  fireEvent.pointerDown(dialog()!)
  fireEvent.click(dialog()!)
  expect(dialog()).toBeNull()
})
