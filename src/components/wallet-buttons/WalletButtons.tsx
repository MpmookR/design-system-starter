import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/cn'

import applePay from './apple-pay.png'
import { createGooglePayButton } from './google-pay'

export type Wallet = 'apple' | 'google'

interface WalletButtonsProps {
  onPay: (wallet: Wallet) => void
}

/**
 * Quick payment buttons. They only look and press like the real ones: no
 * payment is started. Apple's is their artwork, because their own button only
 * shows where Apple Pay is set up. Google's is drawn by their script.
 */
export function WalletButtons({ onPay }: WalletButtonsProps) {
  const googleSlot = useRef<HTMLDivElement>(null)
  const latestOnPay = useRef(onPay)
  const [hasGoogle, setHasGoogle] = useState(false)

  useEffect(() => {
    latestOnPay.current = onPay
  }, [onPay])

  useEffect(() => {
    let isGone = false
    createGooglePayButton(() => latestOnPay.current('google')).then(
      (button) => {
        if (isGone) return
        googleSlot.current?.replaceChildren(button)
        setHasGoogle(true)
      },
      // Blocked or offline: leave the button out instead of an empty gap.
      () => {},
    )
    return () => {
      isGone = true
    }
  }, [])

  return (
    <div className="grid grid-cols-1 gap-3">
      <button
        type="button"
        aria-label="Pay with Apple Pay"
        onClick={() => onPay('apple')}
        // Apple's black, so the artwork's edges disappear into it.
        className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-control bg-[#000000]"
      >
        <img
          src={applePay}
          alt=""
          width={343}
          height={50}
          // The words fill the middle 40%, so the ends can be cut off.
          className="h-auto w-[19rem] max-w-[220%] shrink-0"
        />
      </button>
      <div
        ref={googleSlot}
        className={cn(
          'h-12 overflow-hidden rounded-control has-focus-visible:focus-outline',
          !hasGoogle && 'hidden',
        )}
      />
    </div>
  )
}
