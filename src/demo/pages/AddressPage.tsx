import { AddressFields, Card, useAddress } from '@/components'

import { Code, Notes, Section } from '../PageParts'

export function AddressPage() {
  const address = useAddress()

  return (
    <>
      <Section title="Example">
        <Card className="max-w-xl p-[min(1rem,4cqi)]">
          <fieldset className="min-w-0">
            <legend className="mb-4 px-4 font-heading text-xl font-semibold">
              Delivery address
            </legend>
            <AddressFields address={address} purpose="shipping" />
          </fieldset>
        </Card>
      </Section>
      <Section title="How it behaves">
        <Notes>
          <li>
            Browsers can fill it in. <code>purpose</code> tells them whether to
            use the billing or the delivery address.
          </li>
          <li>
            Postcodes work with or without a space, in capitals or not. They
            have to be from the UK, so change <code>validatePostcode</code> for
            other countries.
          </li>
          <li>
            If you already have an address, offer it first. The{' '}
            <a href="#payment" className="underline">
              payment pattern
            </a>{' '}
            shows how.
          </li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`const address = useAddress()

<fieldset>
  <legend>Billing address</legend>
  <AddressFields address={address} purpose="billing" />
</fieldset>`}</Code>
      </Section>
    </>
  )
}
