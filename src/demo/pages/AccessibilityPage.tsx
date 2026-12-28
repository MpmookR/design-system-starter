import { Button, TextField } from '@/components'

import { Notes, Section } from '../PageParts'

export function AccessibilityPage() {
  return (
    <>
      <Section title="Try it with a keyboard">
        <p className="max-w-prose">
          Press Tab to move through these. The outline shows where you are.
        </p>
        <div className="flex flex-wrap items-end gap-4">
          <TextField label="Name" autoComplete="off" />
          <Button variant="secondary">Cancel</Button>
          <Button>Save</Button>
        </div>
      </Section>
      <Section title="What every part does">
        <Notes>
          <li>Text has at least 4.5:1 contrast. Edges and focus have 3:1.</li>
          <li>
            Focus uses an outline, so it also shows in Windows high contrast
            mode.
          </li>
          <li>Motion stops when someone asks for reduced motion.</li>
          <li>Buttons and fields are at least 44px tall.</li>
          <li>
            Layouts measure in text size, so enlarged text gets the narrow
            layout instead of being cut off. Set the text size to 200% in
            Display to see it.
          </li>
          <li>Colour is never the only sign of a state.</li>
        </Notes>
      </Section>
    </>
  )
}
