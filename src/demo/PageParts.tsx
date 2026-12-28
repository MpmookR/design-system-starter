import type { ReactNode } from 'react'

/** One titled part of an element's page. */
export function Section({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="grid grid-cols-1 gap-5">
      <h2 className="font-heading text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function Notes({ children }: { children: ReactNode }) {
  return <ul className="grid max-w-prose list-disc gap-2 pl-5">{children}</ul>
}

/** Wraps instead of scrolling, so all of it can be read by keyboard. */
export function Code({ children }: { children: string }) {
  return (
    <pre className="rounded-control border bg-surface p-4 font-mono text-sm wrap-anywhere whitespace-pre-wrap">
      <code>{children}</code>
    </pre>
  )
}
