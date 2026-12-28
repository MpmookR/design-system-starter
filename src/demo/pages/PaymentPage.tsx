import { Notes, Section } from '../PageParts'
import { Payment } from '../Payment'
import { Preview } from '../Preview'

export function PaymentPage() {
  return (
    <>
      <Section title="Try the payment">
        <div className="grid max-w-prose gap-2">
          <p>
            This is a demo, so please don’t enter a real card. Use one of these
            test numbers, with any future date and any 3 digits:
          </p>
          <ul className="list-disc pl-5">
            <li>4242 4242 4242 4242 goes through</li>
            <li>4000 0000 0000 0002 is declined</li>
          </ul>
        </div>
        <Preview>
          <Payment />
        </Preview>
      </Section>
      <Section title="How it behaves">
        <Notes>
          <li>
            The total shows in the title, the summary and the button, so nobody
            pays without seeing it.
          </li>
          <li>
            The summary sits above the payment at every width, so people check
            their order before they pay. It starts closed to keep the page
            short.
          </li>
          <li>
            Quick payment comes before the card form, because it’s the least
            work. In this demo it goes straight to the end.
          </li>
          <li>
            The billing address starts as the delivery address, so most people
            don’t type it twice. Unticking it asks for another one.
          </li>
          <li>
            It doesn’t ask for an email, because an order already has one by
            this point. The receipt goes there.
          </li>
          <li>
            Pressing Pay too early shows what’s missing and moves to the first
            problem.
          </li>
          <li>
            A declined card says that no money was taken, and keeps everything
            already typed.
          </li>
          <li>
            For real payments, use your payment provider’s own buttons and card
            fields, so card numbers never reach your code.
          </li>
        </Notes>
      </Section>
      <Section title="Made from">
        <Notes>
          {[
            ['summary', 'Summary'],
            ['wallet-buttons', 'Wallet buttons'],
            ['card-details', 'Card details'],
            ['checkbox', 'Checkbox'],
            ['address', 'Address'],
            ['button', 'Button'],
          ].map(([id, name]) => (
            <li key={id}>
              <a href={`#${id}`} className="underline">
                {name}
              </a>
            </li>
          ))}
        </Notes>
      </Section>
    </>
  )
}
