import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MailIcon } from 'lucide-react'
import { type ComponentProps, useState } from 'react'
import { expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { CardGrid } from './CardGrid'
import { ProductCard } from './ProductCard'

const Product = (props: Partial<ComponentProps<typeof ProductCard>>) => {
  const [quantity, setQuantity] = useState(0)
  return (
    <ProductCard
      headingLevel={2}
      name="Gift card"
      href="#gift-card"
      imageSrc="gift-card.webp"
      details={[{ Icon: MailIcon, label: 'Sent by email' }]}
      price="£25"
      quantity={quantity}
      onQuantityChange={setQuantity}
      {...props}
    />
  )
}

const add = () => screen.getByRole('button', { name: 'Add Gift card' })
const remove = () =>
  screen.queryByRole('button', { name: 'Remove one Gift card' })

test('links its name to the product', () => {
  render(<Product />)
  expect(
    screen.getByRole('heading', { level: 2, name: 'Gift card' }),
  ).toContainElement(screen.getByRole('link', { name: 'Gift card' }))
})

test('counts what is added, and keeps focus when the last one goes', async () => {
  const { container } = render(<Product />)
  expect(remove()).toBeNull()

  await userEvent.click(add())
  expect(add()).toHaveFocus()
  await userEvent.click(add())
  expect(screen.getByText('2 Gift card in your basket')).toBeInTheDocument()
  expect(await axe(container)).toHaveNoViolations()

  await userEvent.click(remove()!)
  await userEvent.click(remove()!)
  expect(remove()).toBeNull()
  expect(add()).toHaveFocus()
})

test('ignores presses while loading', async () => {
  const onQuantityChange = vi.fn()
  render(<Product quantity={1} isLoading onQuantityChange={onQuantityChange} />)
  await userEvent.click(add())
  await userEvent.click(remove()!)
  expect(onQuantityChange).not.toHaveBeenCalled()
})

test('says when it is sold out, with nothing to press', () => {
  render(<Product isSoldOut />)
  expect(screen.getByText('Sold out')).toBeVisible()
  expect(screen.queryByRole('button')).toBeNull()
})

test('a grid is a list with one item for each card', async () => {
  const { container } = render(
    <CardGrid>
      <Product name="Small" details={[]} />
      <Product name="Large" details={[]} />
    </CardGrid>,
  )
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(await axe(container)).toHaveNoViolations()
})
