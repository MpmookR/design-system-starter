import { CreditCardIcon } from 'lucide-react'

import { Card } from '../Card'
import { TextField } from '../TextField'
import { isAmex } from './card-rules'
import type { useCardDetails } from './use-card-details'

interface CardDetailsProps {
  /** From useCardDetails. */
  card: ReturnType<typeof useCardDetails>
}

/**
 * The four card fields. Browsers can fill them in from a saved card. Examples
 * sit inside the fields, as on most payment forms. They go once someone types,
 * so every error repeats the format.
 */
export function CardDetails({ card }: CardDetailsProps) {
  return (
    <Card className="p-[min(1rem,4cqi)]">
      <fieldset className="@container min-w-0">
        <legend className="mb-4 px-4 font-heading text-xl font-semibold">
          Card details
        </legend>
        <div className="grid grid-cols-1 items-start gap-x-4 gap-y-5 @sm:grid-cols-2">
          <TextField
            label="Name on card"
            placeholder="As shown on the card"
            autoComplete="cc-name"
            className="@sm:col-span-2"
            {...card.name.fieldProps}
          />
          <TextField
            label="Card number"
            placeholder="1234 1234 1234 1234"
            inputMode="numeric"
            autoComplete="cc-number"
            className="@sm:col-span-2"
            suffix={<CreditCardIcon aria-hidden className="size-5 shrink-0" />}
            {...card.number.fieldProps}
          />
          <TextField
            label="Expiry date"
            placeholder="MM/YY"
            inputMode="numeric"
            autoComplete="cc-exp"
            {...card.expiry.fieldProps}
          />
          <TextField
            label="Security code"
            placeholder={isAmex(card.number.value) ? '1234' : '123'}
            inputMode="numeric"
            autoComplete="cc-csc"
            {...card.securityCode.fieldProps}
          />
        </div>
      </fieldset>
    </Card>
  )
}
