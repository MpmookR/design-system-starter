import { Card, WarningCard } from '@/components'

import { Code, Notes, Section } from '../PageParts'
import { ProductExample } from '../ProductExample'

export function CardPage() {
  return (
    <>
      <Section title="Card">
        <Card className="max-w-md">
          <p>A £25 gift card for Sam, sent to sam@example.com.</p>
        </Card>
      </Section>
      <Section title="Product card">
        <ProductExample />
        <Notes>
          <li>
            Put several in a <code>CardGrid</code>. It’s a list, so screen
            readers say how many there are, and the prices line up however long
            the text is.
          </li>
          <li>
            The name links to the product, and pressing anywhere else on the
            card opens it too. Here they all open the gift card order.
          </li>
          <li>
            Once one is added, the plus becomes a quantity picker, so people can
            see it worked and change their mind. The new number is read out.
          </li>
          <li>
            While the basket is saving, more presses are ignored. The medium
            card shows this.
          </li>
          <li>
            When it’s sold out, the picture fades under a “Sold out” label and
            the plus is greyed out and can’t be pressed. The name stays strong,
            because it still opens the product.
          </li>
          <li>
            A photo fills the space and loses its edges, so keep the product in
            the middle. For a cut-out with a clear background, use{' '}
            <code>imageFit="contain"</code> to show all of it on the theme’s
            tint.
          </li>
        </Notes>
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
            They have 20px of space inside, or 16px around fields and steps,
            which bring space of their own.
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

<CardGrid>
  <ProductCard
    name="Gift card"
    href="/gift-card"
    imageSrc={giftCard}
    description="Your personalised art on silk"
    highlight="Sent by email"
    details={[{ Icon: UserRoundIcon, label: 'Made out to them by name' }]}
    price="£25"
    priceNote="For one gift card"
    quantity={quantity}
    onQuantityChange={setQuantity}
    isLoading={isSaving}
    isSoldOut={isSoldOut}
  />
</CardGrid>

<WarningCard title="Allergy">
  <p>Rubber accelerators</p>
</WarningCard>`}</Code>
      </Section>
    </>
  )
}
