import { useField, type Validate } from '../use-field'

export const validateStreet: Validate = (value) =>
  value.trim() ? undefined : 'Enter the building and street'

export const validateTown: Validate = (value) =>
  value.trim() ? undefined : 'Enter the town or city'

/** UK postcodes, with or without the space. */
export const validatePostcode: Validate = (value) =>
  /^[a-z]{1,2}\d[a-z\d]? ?\d[a-z]{2}$/i.test(value.trim())
    ? undefined
    : 'Enter a full postcode, such as SW1A 1AA'

/** Holds what someone types into AddressFields, and whether it's complete. */
export function useAddress() {
  const street = useField(validateStreet)
  const extra = useField(() => undefined)
  const town = useField(validateTown)
  const postcode = useField(validatePostcode, '', (value) =>
    value.toUpperCase(),
  )
  const fields = [street, extra, town, postcode]

  return {
    street,
    extra,
    town,
    postcode,
    isValid: fields.every((field) => field.isValid),
    /** Shows every error now, such as when someone presses Pay. */
    reveal: () => fields.forEach((field) => field.reveal()),
  }
}
