import { XIcon } from 'lucide-react'
import { type ReactNode, useEffect, useId, useRef } from 'react'

interface OverlayProps {
  isOpen: boolean
  /** Called by the close button, Escape and a press outside. */
  onClose: () => void
  /** A short line beside the close button, such as "Cover details". */
  label: string
  title: string
  children: ReactNode
}

/**
 * Shows more detail over the page, without losing someone's place. It's a
 * native dialog, so the browser keeps the keyboard inside and puts focus back
 * where it was afterwards.
 */
export function Overlay({
  isOpen,
  onClose,
  label,
  title,
  children,
}: OverlayProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const startedOutside = useRef(false)
  const titleId = useId()

  useEffect(() => {
    if (!isOpen) return dialog.current?.close()
    if (!dialog.current?.open) dialog.current?.showModal()
    // Reading starts at the title, not at the close button.
    heading.current?.focus()
  }, [isOpen])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      // The content covers the whole dialog, so only the page behind is "it".
      // Both ends count, so selecting text past the edge doesn't close it.
      onPointerDown={(event) => {
        startedOutside.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (startedOutside.current && event.target === event.currentTarget)
          onClose()
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(42rem,100%-2rem)] max-w-none flex-col overflow-hidden rounded-card border bg-background text-foreground transition-opacity duration-200 backdrop:bg-foreground/15 backdrop:backdrop-blur-sm open:flex starting:open:opacity-0"
    >
      {/* Stays put while the rest scrolls, so closing is always in reach. */}
      <div className="flex items-center justify-between gap-4 py-3 pr-3 pl-[min(1.5rem,5vw)]">
        <p className="text-muted-foreground">{label}</p>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-selected"
        >
          <XIcon aria-hidden className="size-6" />
        </button>
      </div>
      <div
        role="group"
        aria-labelledby={titleId}
        // Lets the keyboard scroll it, even with nothing to press inside.
        tabIndex={0}
        className="min-h-0 overflow-y-auto overscroll-contain px-[min(1.5rem,5vw)] pb-8 focus-visible:-outline-offset-4"
      >
        <h2
          ref={heading}
          id={titleId}
          tabIndex={-1}
          className="font-heading text-3xl leading-tight font-semibold text-balance outline-none"
        >
          {title}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-6">{children}</div>
      </div>
    </dialog>
  )
}
