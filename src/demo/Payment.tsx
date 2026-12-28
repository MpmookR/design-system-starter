import { CircleAlertIcon, CircleCheckIcon, LockIcon } from 'lucide-react'
import { type FormEvent, useRef, useState } from 'react'

import {
  AddressFields,
  Button,
  Card,
  CardDetails,
  Checkbox,
  Summary,
  SummaryRow,
  useAddress,
  useCardDetails,
  WalletButtons,
} from '@/components'

const PAY_MS = 1200
const TOTAL = '£27.50'
/** Asked for earlier in the order, so this screen doesn't ask again. */
const EMAIL = 'sam@example.com'
const DELIVERY_ADDRESS = '12 High Street, London, SW1A 1AA'
/** The test number that payment providers use for a declined card. */
const DECLINED_CARD = '4000 0000 0000 0002'

/** A payment screen. Nothing is sent or saved. */
export function Payment() {
  const card = useCardDetails()
  const billing = useAddress()
  const [isSameAddress, setIsSameAddress] = useState(true)
  const [status, setStatus] = useState<
    'ready' | 'paying' | 'declined' | 'paid'
  >('ready')
  const form = useRef<HTMLFormElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const isValid = card.isValid && (isSameAddress || billing.isValid)

  const finish = () => {
    setStatus('paid')
    // After the new heading is on the page.
    requestAnimationFrame(() => heading.current?.focus())
  }

  const pay = (event: FormEvent) => {
    event.preventDefault()
    if (!isValid) {
      card.reveal()
      if (!isSameAddress) billing.reveal()
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLInputElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    setStatus('paying')
    setTimeout(() => {
      if (card.number.value === DECLINED_CARD) return setStatus('declined')
      finish()
    }, PAY_MS)
  }

  if (status === 'paid')
    return (
      <Card className="grid justify-items-start gap-3">
        <CircleCheckIcon aria-hidden className="size-10 text-primary" />
        <h3
          ref={heading}
          tabIndex={-1}
          className="font-heading text-3xl font-semibold outline-none"
        >
          You’ve paid {TOTAL}
        </h3>
        <p>
          We’ve sent a receipt to <span className="wrap-anywhere">{EMAIL}</span>
          .
        </p>
      </Card>
    )

  return (
    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6">
      <h3 className="font-heading text-3xl leading-tight font-semibold text-balance">
        Your payment details
      </h3>
      <Summary
        title="Your order"
        detail="2 items"
        total={TOTAL}
        headingLevel={4}
      >
        <SummaryRow label="Gift card for Sam" value="£25.00" />
        <SummaryRow label="Printed card" value="£2.50" />
        <SummaryRow label="Delivery" value="Free" />
        <SummaryRow label="Total" value={TOTAL} isTotal />
      </Summary>
      <WalletButtons
        onPay={() => {
          // A payment that's already going through can't be paid twice.
          if (status !== 'paying') finish()
        }}
      />
      <p className="flex items-center gap-4 text-muted-foreground before:h-px before:grow before:bg-border after:h-px after:grow after:bg-border">
        or pay with card
      </p>
      <form
        ref={form}
        noValidate
        onSubmit={pay}
        className="grid grid-cols-1 gap-6"
      >
        <CardDetails card={card} />
        <Card className="p-[min(1rem,4cqi)]">
          <fieldset className="min-w-0">
            <legend className="mb-2 px-4 font-heading text-xl font-semibold">
              Billing address
            </legend>
            <Checkbox
              label="Same as delivery address"
              hint={DELIVERY_ADDRESS}
              checked={isSameAddress}
              onChange={(event) => setIsSameAddress(event.target.checked)}
              className="px-4"
            />
            {!isSameAddress && (
              <div className="mt-4">
                <AddressFields address={billing} purpose="billing" />
              </div>
            )}
          </fieldset>
        </Card>
        <div className="grid gap-3">
          {/* Always on the page, so screen readers notice the message. */}
          <div role="alert">
            {status === 'declined' && (
              <p className="flex items-start gap-2 px-4 text-danger">
                <CircleAlertIcon aria-hidden className="mt-1 size-4 shrink-0" />
                Your bank declined this card, so you haven’t been charged. Try
                another card, or contact your bank.
              </p>
            )}
          </div>
          <Button
            type="submit"
            size="lg"
            isNotReady={!isValid}
            isLoading={status === 'paying'}
            loadingLabel="Paying"
          >
            <LockIcon aria-hidden />
            Pay {TOTAL}
          </Button>
        </div>
      </form>
    </div>
  )
}
