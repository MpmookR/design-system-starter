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
  expect(find(' BUTT ')).toEqual([['button', undefined]])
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
