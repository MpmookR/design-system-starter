import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MailIcon } from 'lucide-react'
import { expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { ProductCard } from './ProductCard'

test('names the product on its add button', async () => {
  const onAdd = vi.fn()
  const { container } = render(
    <ProductCard
      headingLevel={2}
      name="Gift card"
      imageSrc="gift-card.webp"
      details={[{ Icon: MailIcon, label: 'Sent by email' }]}
      price="£25"
      onAdd={onAdd}
    />,
  )
  expect(screen.getByRole('heading', { name: 'Gift card' })).toBeVisible()
  expect(screen.getByRole('listitem')).toHaveTextContent('Sent by email')

  await userEvent.click(screen.getByRole('button', { name: 'Add Gift card' }))
  expect(onAdd).toHaveBeenCalledOnce()
  expect(await axe(container)).toHaveNoViolations()
})
