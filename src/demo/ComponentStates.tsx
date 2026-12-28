import { type ReactNode, useState } from 'react'
import { ArrowRightIcon, CreditCardIcon } from 'lucide-react'

import { Button, Card, TextField } from '@/components'

const LOADING_MS = 2000

export function ComponentStates() {
  return (
    <div className="grid gap-12">
      <Example title="Text field">
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
          <TextField
            label="Name"
            hint="As it’s written on your passport"
            autoComplete="off"
          />
          <TextField
            label="Yearly turnover"
            hint="Whole pounds, before costs"
            prefix="£"
            inputMode="numeric"
          />
          <TextField
            label="Card number"
            defaultValue="1234"
            error="Enter all 16 digits from the front of the card"
            suffix={<CreditCardIcon aria-hidden className="size-5 shrink-0" />}
          />
          <TextField label="Country" defaultValue="United Kingdom" disabled />
        </div>
      </Example>

      <Example title="Button">
        <div className="flex flex-wrap gap-3">
          <Button>
            Primary
            <ArrowRightIcon aria-hidden />
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button isNotReady>Not ready yet</Button>
          <Button disabled>Disabled</Button>
          <LoadingExample />
        </div>
      </Example>

      <Example title="Smooth corner">
        <div className="grid gap-6 sm:grid-cols-2">
          <Card className="grid min-h-40 place-items-center">Smooth</Card>
          <div className="grid min-h-40 place-items-center rounded-(--corner-card) border bg-surface p-6">
            Standard
          </div>
        </div>
      </Example>
    </div>
  )
}

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6">
      <h3 className="font-heading text-2xl font-semibold">{title}</h3>
      {children}
    </section>
  )
}

function LoadingExample() {
  const [isLoading, setIsLoading] = useState(false)
  const load = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), LOADING_MS)
  }
  return (
    <Button isLoading={isLoading} loadingLabel="Saving" onClick={load}>
      Press to load
    </Button>
  )
}
