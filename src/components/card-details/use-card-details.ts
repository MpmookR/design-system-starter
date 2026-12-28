import { useField } from '../use-field'
import {
  formatCardNumber,
  formatExpiry,
  formatSecurityCode,
  validateCardName,
  validateCardNumber,
  validateExpiry,
  validateSecurityCode,
} from './card-rules'

/** Holds what someone types into CardDetails, and whether it's ready to send. */
export function useCardDetails() {
  const number = useField(validateCardNumber, '', formatCardNumber)
  const expiry = useField((value) => validateExpiry(value), '', formatExpiry)
  const securityCode = useField(
    (value) => validateSecurityCode(value, number.value),
    '',
    formatSecurityCode,
  )
  const name = useField(validateCardName)
  const fields = [number, expiry, securityCode, name]

  return {
    number,
    expiry,
    securityCode,
    name,
    isValid: fields.every((field) => field.isValid),
    /** Shows every error now, such as when someone presses Pay. */
    reveal: () => fields.forEach((field) => field.reveal()),
  }
}
