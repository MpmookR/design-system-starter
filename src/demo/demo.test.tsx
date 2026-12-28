import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { groups } from './catalogue'
import { DemoPage } from './DemoPage'
import { findPages } from './find-pages'
import { validateAmount, validateEmail } from './gift-order'

const pages = groups.flatMap((group) => group.pages)

beforeEach(() => {
  window.location.hash = ''
  // jsdom doesn't scroll.
  window.scrollTo = vi.fn()
  Element.prototype.scrollIntoView = vi.fn()
})

/** Changes the address, as pressing a link does in a browser. */
async function visit(id: string) {
  await act(async () => {
    window.location.hash = id
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
}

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
  await visit('gift-order')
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
  await userEvent.click(screen.getByRole('button', { name: 'Display' }))
  await userEvent.click(screen.getByRole('radio', { name: 'Plain' }))
  expect(document.documentElement).toHaveAttribute('data-theme', 'plain')
})

test('every address is used once', () => {
  const ids = [...groups, ...pages].map(({ id }) => id)
  expect(new Set(ids).size).toBe(ids.length)
})

test('the filter finds a page by name, then by what is on it', () => {
  const find = (query: string) =>
    findPages(groups, query).flatMap(({ matches }) =>
      matches.map(({ page, because }) => [page.id, because]),
    )
  expect(find(' TEXT F ')).toEqual([['text-field', undefined]])
  expect(find('loading')).toEqual([['button', 'Loading']])
  expect(find('zebra')).toEqual([])
})

test('typing in the filter narrows the sidebar', async () => {
  const user = userEvent.setup()
  const { container } = render(<DemoPage />)
  const sidebar = within(
    screen.getByRole('navigation', { name: 'Design system' }),
  )
  const filter = sidebar.getByRole('searchbox')
  await user.type(filter, 'error')
  expect(sidebar.getAllByRole('link')).toHaveLength(1)
  expect(sidebar.getByRole('link', { name: /Text field/ })).toHaveAttribute(
    'href',
    '#text-field',
  )
  expect(sidebar.getByRole('status')).toHaveTextContent('1 result')
  expect(await axe(container)).toHaveNoViolations()
  await user.clear(filter)
  await user.type(filter, 'zebra')
  expect(sidebar.getByText(/Nothing matches/)).toBeVisible()
})

test('a page opens its group, marks its link and takes focus', async () => {
  render(<DemoPage />)
  const group = screen.getByRole('button', { name: 'Components' })
  expect(group).toHaveAttribute('aria-expanded', 'false')
  await visit('button')
  expect(
    screen.getByRole('heading', { level: 1, name: 'Button' }),
  ).toHaveFocus()
  expect(document.title).toBe('Button, Design system starter')
  expect(group).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('link', { name: 'Button' })).toHaveAttribute(
    'aria-current',
    'page',
  )
  await visit('components')
  expect(screen.getByRole('heading', { name: 'Components' })).toHaveFocus()
})

test('the overview links to every page', async () => {
  const { container } = render(<DemoPage />)
  const main = within(screen.getByRole('main'))
  for (const { name } of pages)
    expect(main.getByRole('link', { name })).toBeVisible()
  expect(await axe(container)).toHaveNoViolations()
})

test.each(pages.map(({ id, name }) => [id, name]))(
  'the %s page has no accessibility problems axe can find',
  async (id, name) => {
    const { container } = render(<DemoPage />)
    await visit(id)
    expect(screen.getByRole('heading', { level: 1, name })).toBeVisible()
    expect(await axe(container)).toHaveNoViolations()
  },
)

test('a payment explains what is missing, a declined card, then success', async () => {
  const user = userEvent.setup()
  const { container } = render(<DemoPage />)
  await visit('payment')
  const number = screen.getByRole('textbox', { name: 'Card number' })
  const pay = screen.getByRole('button', { name: 'Pay £27.50' })
  await user.click(pay)
  await waitFor(() =>
    expect(screen.getByRole('textbox', { name: 'Name on card' })).toHaveFocus(),
  )
  expect(number).toBeInvalid()

  await user.type(number, '4000000000000002')
  await user.type(screen.getByRole('textbox', { name: 'Expiry date' }), '1299')
  await user.type(screen.getByRole('textbox', { name: 'Security code' }), '123')
  await user.type(screen.getByRole('textbox', { name: 'Name on card' }), 'Sam')
  await user.click(pay)
  expect(
    await screen.findByText(/declined this card/, {}, { timeout: 3000 }),
  ).toBeVisible()
  expect(await axe(container)).toHaveNoViolations()

  await user.clear(number)
  await user.type(number, '4242424242424242')
  await user.click(pay)
  const paid = await screen.findByRole(
    'heading',
    { name: 'You’ve paid £27.50' },
    { timeout: 3000 },
  )
  await waitFor(() => expect(paid).toHaveFocus())
}, 15_000)

test('quick payment skips the form', async () => {
  render(<DemoPage />)
  await visit('payment')
  await userEvent.click(
    screen.getByRole('button', { name: 'Pay with Apple Pay' }),
  )
  expect(
    screen.getByRole('heading', { name: 'You’ve paid £27.50' }),
  ).toBeVisible()
})

test('a different billing address is asked for before paying', async () => {
  const user = userEvent.setup()
  const { container } = render(<DemoPage />)
  await visit('payment')
  expect(screen.queryByRole('textbox', { name: 'Postcode' })).toBeNull()
  await user.click(
    screen.getByRole('checkbox', { name: 'Same as delivery address' }),
  )
  await user.click(screen.getByRole('button', { name: 'Pay £27.50' }))
  expect(screen.getByRole('textbox', { name: 'Postcode' })).toBeInvalid()
  expect(await axe(container)).toHaveNoViolations()
})
