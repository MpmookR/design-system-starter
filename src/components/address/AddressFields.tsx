import { TextField } from '../TextField'
import type { useAddress } from './use-address'

interface AddressFieldsProps {
  /** From useAddress. */
  address: ReturnType<typeof useAddress>
  /** Tells browsers which saved address to fill in. */
  purpose: 'billing' | 'shipping'
}

/** A UK address. Put it in a fieldset that says whose address it is. */
export function AddressFields({ address, purpose }: AddressFieldsProps) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 items-start gap-x-4 gap-y-5 @sm:grid-cols-2">
        <TextField
          label="Address"
          placeholder="Building and street"
          autoComplete={`${purpose} address-line1`}
          className="@sm:col-span-2"
          {...address.street.fieldProps}
        />
        <TextField
          label="Flat or floor (optional)"
          autoComplete={`${purpose} address-line2`}
          className="@sm:col-span-2"
          {...address.extra.fieldProps}
        />
        <TextField
          label="Town or city"
          autoComplete={`${purpose} address-level2`}
          {...address.town.fieldProps}
        />
        <TextField
          label="Postcode"
          autoComplete={`${purpose} postal-code`}
          {...address.postcode.fieldProps}
        />
      </div>
    </div>
  )
}
