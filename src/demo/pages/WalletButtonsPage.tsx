import { useState } from 'react'

import { type Wallet, WalletButtons } from '@/components'

import { Code, Notes, Section } from '../PageParts'

const names: Record<Wallet, string> = {
  apple: 'Apple Pay',
  google: 'Google Pay',
}

export function WalletButtonsPage() {
  const [pressed, setPressed] = useState<Wallet>()

  return (
    <>
      <Section title="Example">
        <div className="max-w-md">
          <WalletButtons onPay={setPressed} />
        </div>
        <p role="status">{pressed && `You pressed ${names[pressed]}.`}</p>
      </Section>
      <Section title="How they behave">
        <Notes>
          <li>
            These are for demos. They look right and can be pressed, but no
            payment starts.
          </li>
          <li>
            Google draws its own button, so it needs a connection. If its script
            is blocked, the button is left out.
          </li>
          <li>
            Apple’s real button only shows where Apple Pay is set up, so this
            one uses their artwork.
          </li>
          <li>
            Only the corners follow the theme. The colours and wording belong to
            Apple and Google, so leave them as they are.
          </li>
          <li>
            For real payments, use the buttons from your payment provider.
          </li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`<WalletButtons onPay={(wallet) => pay(wallet)} />`}</Code>
      </Section>
    </>
  )
}
