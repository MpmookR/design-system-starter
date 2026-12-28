import { CardDetails, useCardDetails } from '@/components'

import { Code, Notes, Section } from '../PageParts'

export function CardDetailsPage() {
  const card = useCardDetails()

  return (
    <>
      <Section title="Example">
        <p className="max-w-prose">
          Please don’t enter a real card. Try 4242 4242 4242 4242.
        </p>
        <div className="max-w-xl">
          <CardDetails card={card} />
        </div>
      </Section>
      <Section title="How it behaves">
        <Notes>
          <li>
            Examples sit inside the fields, so the space underneath is only for
            errors. The labels always stay, and each error says what to enter.
          </li>
          <li>
            Spaces and the slash are added for you, and pasted numbers are
            tidied.
          </li>
          <li>
            It checks the length, the check digit and the expiry date before
            anything is sent.
          </li>
          <li>
            Amex cards have 15 digits and a 4-digit security code, and it allows
            for both.
          </li>
          <li>Browsers can fill it in from a saved card.</li>
          <li>
            For real payments, use your payment provider’s own card fields, so
            card numbers never reach your code. Match them to this layout.
          </li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`const card = useCardDetails()

<CardDetails card={card} />
<Button isNotReady={!card.isValid}>Pay</Button>`}</Code>
      </Section>
    </>
  )
}
