import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from 'vitest-axe'

import { WarningCard } from './WarningCard'

test('says it is a warning in words, not only with colour', async () => {
  const { container } = render(
    <WarningCard title="Allergy">Rubber accelerators</WarningCard>,
  )
  expect(
    screen.getByRole('heading', { level: 2, name: /Warning: ?Allergy/ }),
  ).toBeVisible()
  expect(await axe(container)).toHaveNoViolations()
})
