import { Card } from '@/components'

import { Code, Notes, Section } from '../PageParts'

export function CardPage() {
  return (
    <>
      <Section title="Example">
        <Card className="max-w-md">
          <p>A £25 gift card for Sam, sent to sam@example.com.</p>
        </Card>
      </Section>
      <Section title="How it behaves">
        <Notes>
          <li>It fills the space it’s given and grows with its content.</li>
          <li>
            Its corner is always smooth, whatever fields and buttons use. See{' '}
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
</Card>`}</Code>
      </Section>
    </>
  )
}
