import { Summary, SummaryRow } from '@/components'

import { Code, Notes, Section } from '../PageParts'

function Example({ isOpenAtFirst }: { isOpenAtFirst?: boolean }) {
  return (
    <div className="max-w-md">
      <Summary
        title="Your order"
        detail="2 items"
        total="£27.50"
        headingLevel={3}
        isOpenAtFirst={isOpenAtFirst}
      >
        <SummaryRow label="Gift card" value="£25.00" />
        <SummaryRow label="Printed card" value="£2.50" />
        <SummaryRow label="Total" value="£27.50" isTotal />
      </Summary>
    </div>
  )
}

export function SummaryPage() {
  return (
    <>
      <Section title="Closed">
        <Example />
      </Section>
      <Section title="Open">
        <Example isOpenAtFirst />
      </Section>
      <Section title="How it behaves">
        <Notes>
          <li>The total always shows, so opening the list is a choice.</li>
          <li>
            While closed, the list is hidden from the keyboard and screen
            readers too.
          </li>
          <li>
            The title is a real heading. Set <code>headingLevel</code> to fit
            the page around it.
          </li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`<Summary title="Your order" detail="2 items" total="£27.50">
  <SummaryRow label="Gift card" value="£25.00" />
  <SummaryRow label="Printed card" value="£2.50" />
  <SummaryRow label="Total" value="£27.50" isTotal />
</Summary>`}</Code>
      </Section>
    </>
  )
}
