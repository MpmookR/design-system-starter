import { ActionRow, Button } from '@/components'

import { Code, Notes, Section } from '../PageParts'

function Row() {
  return (
    <ActionRow
      secondary={
        <Button variant="ghost" size="lg">
          Back
        </Button>
      }
    >
      <Button size="lg">Next</Button>
    </ActionRow>
  )
}

export function ActionRowPage() {
  return (
    <>
      <Section title="With room">
        <div className="max-w-2xl">
          <Row />
        </div>
      </Section>
      <Section title="In a narrow space">
        <div className="max-w-xs">
          <Row />
        </div>
      </Section>
      <Section title="How it behaves">
        <Notes>
          <li>
            From 28rem, the main button takes the right half and the way back
            sits on the left. Below that, they stack.
          </li>
          <li>
            It measures its own space, not the screen, so it also works in a
            side panel.
          </li>
          <li>The keyboard reaches the main button first at every width.</li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`<ActionRow secondary={<Button variant="ghost" size="lg">Back</Button>}>
  <Button size="lg">Next</Button>
</ActionRow>`}</Code>
      </Section>
    </>
  )
}
