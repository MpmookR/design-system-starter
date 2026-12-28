import type { ReactNode } from 'react'

interface ActionRowProps {
  /** The way back, such as Back or Cancel. */
  secondary?: ReactNode
  /** The main button. */
  children: ReactNode
}

/**
 * Keeps the main button in one place: the right half when there's room, full
 * width above the way back when there isn't.
 */
export function ActionRow({ secondary, children }: ActionRowProps) {
  return (
    <div className="@container">
      <div className="grid gap-3 @md:grid-cols-2 @md:gap-6">
        {/* First for the keyboard at every width, wherever it sits on screen. */}
        <div className="grid @md:col-start-2 @md:row-start-1">{children}</div>
        {secondary && (
          <div className="grid @md:row-start-1 @md:justify-self-start">
            {secondary}
          </div>
        )}
      </div>
    </div>
  )
}
