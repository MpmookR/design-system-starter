import { Card, WarningCard } from '@/components'

import { Code, Fact, Facts, Section } from '../PageParts'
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
        <Facts>
          <Fact label="Several cards">
            Put them in a <code>CardGrid</code>. The prices line up, and screen
            readers say how many there are.
          </Fact>
          <Fact label="Open">
            Press the name or anywhere on the card. Here, it goes to the gift
            card order.
          </Fact>
          <Fact label="Add">
            The plus becomes − 1 +. Screen readers hear the new number.
          </Fact>
          <Fact label="Loading">
            More presses are ignored. Try it on the medium card.
          </Fact>
          <Fact label="Sold out">
            The picture fades and the plus turns off. The card still opens the
            product.
          </Fact>
          <Fact label="Photo">
            It fills the space, so keep the product in the middle.
          </Fact>
          <Fact label="Cut-out">
            Use <code>imageFit="contain"</code> to show all of it on the theme’s
            tint.
          </Fact>
        </Facts>
      </Section>
      <Section title="Warning card">
        <WarningCard title="Allergy" headingLevel={3} className="max-w-md">
          <p>Rubber accelerators</p>
        </WarningCard>
        <Facts>
          <Fact label="Use it for">
            Something people must not miss, such as an allergy.
          </Fact>
          <Fact label="Write">
            The topic in the title, and the detail underneath.
          </Fact>
          <Fact label="How many">
            One or two on a screen. If everything is a warning, nothing is.
          </Fact>
          <Fact label="Without colour">
            The icon says it’s a warning, and screen readers hear “Warning”.
          </Fact>
          <Fact label="Not for">
            Mistakes in a form. Show the error on the field instead.
          </Fact>
        </Facts>
      </Section>
      <Section title="All cards">
        <Facts>
          <Fact label="Size">
            They fill the space they’re given and grow with their content.
          </Fact>
          <Fact label="Space inside">
            20px, or 16px around fields and steps.
          </Fact>
          <Fact label="Corners">
            Always smooth. See{' '}
            <a href="#corners" className="underline">
              Corners
            </a>
            .
          </Fact>
        </Facts>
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
