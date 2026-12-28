import { CreditCardIcon } from 'lucide-react'

import { Card } from '../Card'
import { TextField } from '../TextField'
import type { useCardDetails } from './use-card-details'

interface CardDetailsProps {
  /** From useCardDetails. */
  card: ReturnType<typeof useCardDetails>
}

/** The four card fields. Browsers can fill them in from a saved card. */
export function CardDetails({ card }: CardDetailsProps) {
  return (
    <Card className="p-[min(1rem,4cqi)]">
      <fieldset className="@container min-w-0">
        <legend className="mb-4 px-4 font-heading text-xl font-semibold">
          Card details
        </legend>
        <div className="grid grid-cols-1 items-start gap-x-4 gap-y-5 @sm:grid-cols-2">
          <TextField
            label="Card number"
            inputMode="numeric"
            autoComplete="cc-number"
            className="@sm:col-span-2"
            suffix={<CreditCardIcon aria-hidden className="size-5 shrink-0" />}
            {...card.number.fieldProps}
          />
          <TextField
            label="Expiry date"
            hint="Month and year, such as 04/29"
            inputMode="numeric"
            autoComplete="cc-exp"
            {...card.expiry.fieldProps}
          />
          <TextField
            label="Security code"
            hint="3 digits on the back, or 4 on the front for Amex"
            inputMode="numeric"
            autoComplete="cc-csc"
            {...card.securityCode.fieldProps}
          />
          <TextField
            label="Name on card"
            autoComplete="cc-name"
            className="@sm:col-span-2"
            {...card.name.fieldProps}
          />
        </div>
      </fieldset>
    </Card>
  )
}
