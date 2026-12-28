import { CreditCardIcon } from 'lucide-react'

import { TextField } from '@/components'

import { Code, Notes, Section } from '../PageParts'

export function TextFieldPage() {
  return (
    <>
      <Section title="States">
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 @2xl:grid-cols-2">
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
      </Section>
      <Section title="How it behaves">
        <Notes>
          <li>
            Use a hint for anything someone needs while they type, such as the
            limits. Use a <code>placeholder</code> only for an example of a
            familiar format, such as MM/YY, because it goes once they start.
          </li>
          <li>
            From top to bottom: label, input, hint, error. The hint stays when
            an error appears, because it often holds the limits.
          </li>
          <li>
            All four are linked, so screen readers read the hint and error with
            the field.
          </li>
          <li>
            <code>useField</code> shows an error when someone leaves a field
            with something wrong in it, not while they type for the first time.
            After that, it updates as they correct it.
          </li>
          <li>
            An empty field isn’t wrong until someone tries to go on, such as by
            pressing Next.
          </li>
          <li>
            Its text stays 16px, because iPhones zoom in on anything smaller.
          </li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`const amount = useField(validateAmount)

<TextField
  label="Gift amount"
  hint="From £10 to £500"
  prefix="£"
  inputMode="numeric"
  {...amount.fieldProps}
/>`}</Code>
      </Section>
    </>
  )
}
