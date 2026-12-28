import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { WalletButtons } from './WalletButtons'

const script = () =>
  document.head.querySelector<HTMLScriptElement>('script[src*="pay.google"]')!

afterEach(() => {
  script()?.remove()
  delete window.google
})

test('leaves Google Pay out if its script is blocked', async () => {
  const onPay = vi.fn()
  render(<WalletButtons onPay={onPay} />)
  await act(async () => script().dispatchEvent(new Event('error')))
  await userEvent.click(
    screen.getByRole('button', { name: 'Pay with Apple Pay' }),
  )
  expect(onPay).toHaveBeenCalledWith('apple')
  expect(screen.getAllByRole('button')).toHaveLength(1)
})

test('shows Google’s own button once its script is ready', async () => {
  const onPay = vi.fn()
  const { container } = render(<WalletButtons onPay={onPay} />)
  window.google = {
    payments: {
      api: {
        PaymentsClient: class {
          createButton({ onClick }: { onClick: () => void }) {
            const button = document.createElement('button')
            button.textContent = 'Google Pay'
            button.onclick = onClick
            return button
          }
        },
      },
    },
  }
  await act(async () => script().dispatchEvent(new Event('load')))
  await userEvent.click(screen.getByRole('button', { name: 'Google Pay' }))
  expect(onPay).toHaveBeenCalledWith('google')
  expect(await axe(container)).toHaveNoViolations()
})
