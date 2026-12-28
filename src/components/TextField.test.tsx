import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from 'vitest-axe'

import { TextField } from './TextField'
import { useField } from './use-field'

const message = 'Enter an amount, such as 25'

function Amount() {
  const { fieldProps, reveal } = useField((value) =>
    /^\d+$/.test(value) ? undefined : message,
  )
  return (
    <>
      <TextField
        label="Amount"
        hint="Whole pounds"
        prefix="£"
        {...fieldProps}
      />
      <button onClick={reveal}>Go on</button>
    </>
  )
}

test('describes the input with its prefix, hint and error', async () => {
  const { container } = render(
    <TextField label="Amount" hint="Whole pounds" prefix="£" error={message} />,
  )
  const input = screen.getByRole('textbox', { name: 'Amount' })
  expect(input).toBeInvalid()
  expect(input).toHaveAccessibleDescription(`£ Whole pounds ${message}`)
  const hint = screen.getByText('Whole pounds')
  expect(input.compareDocumentPosition(hint)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  )
  expect(await axe(container)).toHaveNoViolations()
})

test('waits until someone leaves the field, then updates as they correct it', async () => {
  const user = userEvent.setup()
  render(<Amount />)
  const input = screen.getByRole('textbox', { name: 'Amount' })
  await user.type(input, 'x')
  expect(screen.queryByText(message)).not.toBeInTheDocument()
  await user.tab()
  expect(screen.getByText(message)).toBeVisible()
  await user.clear(input)
  await user.type(input, '25')
  expect(screen.queryByText(message)).not.toBeInTheDocument()
})

test('an empty field is not wrong until someone tries to go on', async () => {
  const user = userEvent.setup()
  render(<Amount />)
  const input = screen.getByRole('textbox', { name: 'Amount' })
  await user.click(input)
  await user.tab()
  expect(input).toBeValid()
  await user.type(input, 'x')
  await user.tab()
  expect(input).toBeInvalid()
  await user.clear(input)
  expect(input).toBeValid()
  await user.click(screen.getByRole('button', { name: 'Go on' }))
  expect(input).toBeInvalid()
})
