import type { ReactNode } from 'react'

import { StepBar } from './StepBar'
import { StepList } from './StepList'
import type { StepsProps } from './types'

interface StepLayoutProps extends StepsProps {
  /** Names the navigation for screen readers, such as "Order progress". */
  label: string
  children: ReactNode
}

/**
 * Puts the full list beside the content from 56rem, and the bar above it below
 * that. It measures its own space, not the screen, so it also works in a panel.
 * Only one version shows at a time; the other is hidden from everyone.
 */
export function StepLayout({ label, children, ...steps }: StepLayoutProps) {
  return (
    <div className="@container">
      <div className="grid gap-8 @4xl:grid-cols-[16rem_1fr] @4xl:gap-16">
        <nav aria-label={label}>
          <div className="hidden @4xl:block">
            <StepList {...steps} />
          </div>
          <div className="@4xl:hidden">
            <StepBar {...steps} />
          </div>
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  )
}
