import { CircleAlertIcon, CircleCheckIcon, LockIcon } from 'lucide-react'
import { type FormEvent, useRef, useState } from 'react'

import {
  Button,
  Card,
  CardDetails,
  Summary,
  SummaryRow,
  TextField,
  useCardDetails,
  useField,
  WalletButtons,
} from '@/components'

import { validateEmail } from './gift-order'

const PAY_MS = 1200
const TOTAL = '£27.50'
/** The test number that payment providers use for a declined card. */
const DECLINED_CARD = '4000 0000 0000 0002'

/** A payment screen. Nothing is sent or saved. */
export function Payment() {
  const email = useField(validateEmail)
  const card = useCardDetails()
  /** Set once paid. A wallet brings its own email address. */
  const [receiptTo, setReceiptTo] = useState('')
  const [status, setStatus] = useState<
    'ready' | 'paying' | 'declined' | 'paid'
  >('ready')
  const form = useRef<HTMLFormElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const isValid = email.isValid && card.isValid

  const finish = (receipt: string) => {
    setReceiptTo(receipt)
    setStatus('paid')
    // After the new heading is on the page.
    requestAnimationFrame(() => heading.current?.focus())
  }

  const pay = (event: FormEvent) => {
    event.preventDefault()
    if (!isValid) {
      email.reveal()
      card.reveal()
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
      finish(email.value)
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
          We’ve sent a receipt to{' '}
          <span className="wrap-anywhere">{receiptTo}</span>.
        </p>
      </Card>
    )

  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-x-10 gap-y-6 @3xl:grid-cols-[minmax(0,1fr)_20rem] @3xl:grid-rows-[auto_1fr]">
        <h3 className="font-heading text-3xl leading-tight font-semibold text-balance">
          Pay {TOTAL}
        </h3>
        {/* Above the form when narrow, beside it when there's room. */}
        <div className="@3xl:col-start-2 @3xl:row-span-2 @3xl:row-start-1">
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
        </div>
        <div className="grid grid-cols-1 content-start gap-6">
          <WalletButtons
            onPay={() => {
              // A payment that's already going through can't be paid twice.
              if (status !== 'paying') finish('the email in your wallet')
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
            <TextField
              label="Email for your receipt"
              type="email"
              autoComplete="email"
              {...email.fieldProps}
            />
            <CardDetails card={card} />
            <div className="grid gap-3">
              {/* Always on the page, so screen readers notice the message. */}
              <div role="alert">
                {status === 'declined' && (
                  <p className="flex items-start gap-2 px-4 text-danger">
                    <CircleAlertIcon
                      aria-hidden
                      className="mt-1 size-4 shrink-0"
                    />
                    Your bank declined this card, so you haven’t been charged.
                    Try another card, or contact your bank.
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
      </div>
    </div>
  )
}
