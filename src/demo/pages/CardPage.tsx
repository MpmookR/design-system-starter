import { Card, WarningCard } from '@/components'

import { Code, Notes, Section } from '../PageParts'

export function CardPage() {
  return (
    <>
      <Section title="Card">
        <Card className="max-w-md">
          <p>A £25 gift card for Sam, sent to sam@example.com.</p>
        </Card>
      </Section>
      <Section title="Warning card">
        <WarningCard title="Allergy" headingLevel={3} className="max-w-md">
          <p>Rubber accelerators</p>
        </WarningCard>
        <Notes>
          <li>
            Use it for something people must not miss, such as an allergy. Name
            the topic in the title and the detail underneath.
          </li>
          <li>
            Keep it to one or two on a screen. If everything is a warning,
            nothing is.
          </li>
          <li>
            The icon and a hidden “Warning” for screen readers mean it doesn’t
            rely on colour.
          </li>
          <li>For a mistake in a form, show the error on the field instead.</li>
        </Notes>
      </Section>
      <Section title="How they behave">
        <Notes>
          <li>
            They fill the space they’re given and grow with their content.
          </li>
          <li>
            Their corners are always smooth, whatever fields and buttons use.
            See{' '}
            <a href="#corners" className="underline">
              Corners
            </a>
            .
          </li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`<Card>
  <p>A £25 gift card for Sam.</p>
</Card>

<WarningCard title="Allergy">
  <p>Rubber accelerators</p>
</WarningCard>`}</Code>
      </Section>
    </>
  )
}
