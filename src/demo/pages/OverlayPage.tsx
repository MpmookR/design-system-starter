import { useState } from 'react'

import { Button, Overlay, WarningCard } from '@/components'

import { Code, Notes, Section } from '../PageParts'

export function OverlayPage() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Section title="Example">
        <div>
          <Button variant="secondary" onClick={() => setIsOpen(true)}>
            See product details
          </Button>
        </div>
        <Overlay
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          label="Product details"
          title="Disposable gloves"
        >
          <p className="text-lg text-muted-foreground">
            Thin gloves for food preparation and cleaning. 100 in a box.
          </p>
          <WarningCard title="Allergy" headingLevel={3}>
            <p>Rubber accelerators</p>
          </WarningCard>
          <Detail title="Size and fit">
            Small, medium and large. They fit either hand. If you’re between two
            sizes, choose the larger one, so they’re easier to take off.
          </Detail>
          <Detail title="How to use them">
            Wash and dry your hands first. Change gloves between tasks, and
            whenever they tear. Use each pair once.
          </Detail>
          <Detail title="Storage">
            Keep the box closed, somewhere cool and dry, away from direct
            sunlight.
          </Detail>
          <Detail title="Delivery and returns">
            Delivered in two to three working days. You can return unopened
            boxes within 30 days.
          </Detail>
        </Overlay>
      </Section>
      <Section title="How it behaves">
        <Notes>
          <li>
            Close it with the button, the Escape key or a press outside. The
            button stays in view while the content scrolls.
          </li>
          <li>
            Focus moves to the title, stays inside while it’s open, and goes
            back to where it was.
          </li>
          <li>
            Use it for more detail on something, so people keep their place. If
            it needs its own link or several steps, make it a page.
          </li>
          <li>Don’t open one from inside another.</li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`<Overlay
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  label="Product details"
  title="Disposable gloves"
>
  {content}
</Overlay>`}</Code>
      </Section>
    </>
  )
}

function Detail({ title, children }: { title: string; children: string }) {
  return (
    <section className="grid gap-1">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p>{children}</p>
    </section>
  )
}
