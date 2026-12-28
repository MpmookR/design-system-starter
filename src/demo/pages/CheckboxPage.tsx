import { Checkbox } from '@/components'

import { Code, Notes, Section } from '../PageParts'

export function CheckboxPage() {
  return (
    <>
      <Section title="States">
        <div className="grid justify-items-start gap-2">
          <Checkbox label="Send me a copy" />
          <Checkbox
            label="Same as delivery address"
            hint="12 High Street, London, SW1A 1AA"
            defaultChecked
          />
          <Checkbox label="Gift wrap" hint="Sold out" disabled />
        </div>
      </Section>
      <Section title="How it behaves">
        <Notes>
          <li>The whole row can be pressed, and is at least 44px tall.</li>
          <li>
            Use it for one yes or no choice that takes effect with the rest of
            the form.
          </li>
          <li>
            If ticking it changes what’s asked, put the new questions straight
            after it.
          </li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`<Checkbox
  label="Same as delivery address"
  hint="12 High Street, London, SW1A 1AA"
  checked={isSame}
  onChange={(event) => setIsSame(event.target.checked)}
/>`}</Code>
      </Section>
    </>
  )
}
