import type { ReactNode } from 'react'

/** Line drawings of the parts. They take their tile's text colour. */
function Art({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 160 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4/5"
    >
      {children}
    </svg>
  )
}

const solid = { fill: 'currentColor', stroke: 'none' }

export const BrandArt = () => (
  <Art>
    <path d="M66 22v-6a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v40a6 6 0 0 1-6 6h-6" />
    <rect x="46" y="22" width="56" height="58" rx="6" />
    <path d="M46 52V28a6 6 0 0 1 6-6h44a6 6 0 0 1 6 6v24Z" {...solid} />
    <path d="M58 66h32" />
  </Art>
)

export const AccessibilityArt = () => (
  <Art>
    <rect x="42" y="29" width="76" height="32" rx="16" {...solid} />
    <rect x="32" y="19" width="96" height="52" rx="26" />
  </Art>
)

export const ColourArt = () => (
  <Art>
    <circle cx="56" cy="45" r="25" {...solid} />
    <circle cx="80" cy="45" r="25" />
    <circle cx="104" cy="45" r="25" />
  </Art>
)

export const TypeArt = () => (
  <Art>
    <text
      x="80"
      y="66"
      textAnchor="middle"
      fontSize="64"
      fontWeight="600"
      style={{ fontFamily: 'var(--heading-font)' }}
      {...solid}
    >
      Aa
    </text>
  </Art>
)

export const CornersArt = () => (
  <Art>
    <path d="M50 76V46c0-26 6-32 32-32h32" />
    <path d="M66 76V52c0-18 4-22 22-22h26v46Z" {...solid} />
  </Art>
)

export const ActionRowArt = () => (
  <Art>
    <path d="M48 34 37 45l11 11M38 45h22" />
    <rect x="78" y="29" width="56" height="32" rx="16" {...solid} />
  </Art>
)

export const ButtonArt = () => (
  <Art>
    <rect x="34" y="24" width="92" height="38" rx="19" />
    <path d="M62 43h32M84 33l10 10-10 10" />
    <path d="M42 70q6 3 14 3h48q8 0 14-3" />
  </Art>
)

export const CardArt = () => (
  <Art>
    <path d="M80 12c38 0 44 4 44 33s-6 33-44 33-44-4-44-33 6-33 44-33Z" />
    <path d="M54 36h34M54 52h52" />
  </Art>
)

export const StepsArt = () => (
  <Art>
    <path d="M50 45h14M96 45h14" />
    <circle cx="34" cy="45" r="14" />
    <path d="m28 45 4 5 8-9" strokeWidth="3" />
    <circle cx="80" cy="45" r="16" {...solid} />
    <circle cx="126" cy="45" r="14" />
  </Art>
)

export const TextFieldArt = () => (
  <Art>
    <path d="M42 18h30" />
    <rect x="26" y="32" width="108" height="38" rx="19" />
    <path d="M46 43v16" />
  </Art>
)

export const AddressArt = () => (
  <Art>
    <path d="M80 80c14-16 24-27 24-42a24 24 0 0 0-48 0c0 15 10 26 24 42Z" />
    <circle cx="80" cy="38" r="8" {...solid} />
  </Art>
)

export const CheckboxArt = () => (
  <Art>
    <rect x="34" y="28" width="34" height="34" rx="7" />
    <path d="m43 45 7 7 11-13M84 45h42" />
  </Art>
)

export const OverlayArt = () => (
  <Art>
    <path d="M40 66H30a6 6 0 0 1-6-6V22a6 6 0 0 1 6-6h10M120 66h10a6 6 0 0 0 6-6V22a6 6 0 0 0-6-6h-10" />
    <rect x="50" y="10" width="60" height="70" rx="10" {...solid} />
  </Art>
)

export const SummaryArt = () => (
  <Art>
    <rect x="34" y="12" width="92" height="66" rx="12" />
    <path d="M48 28h30M104 26l5 5 5-5" />
    <path d="M36 44h88" strokeWidth="3" />
    <path d="M48 56h22M102 56h12M48 67h16M102 67h12" strokeWidth="3" />
  </Art>
)

export const CardDetailsArt = () => (
  <Art>
    <rect x="34" y="16" width="92" height="58" rx="10" />
    <rect x="34" y="28" width="92" height="12" {...solid} />
    <path d="M48 58h6M62 58h6M76 58h6M104 58h8" />
  </Art>
)

export const WalletButtonsArt = () => (
  <Art>
    <rect x="32" y="16" width="96" height="24" rx="12" {...solid} />
    <rect x="34" y="50" width="92" height="22" rx="11" />
    <path d="M70 61h20" />
  </Art>
)

export const PaymentArt = () => (
  <Art>
    <path d="M66 40V28a14 14 0 0 1 28 0v12" />
    <rect x="50" y="40" width="60" height="40" rx="10" {...solid} />
  </Art>
)

export const GiftOrderArt = () => (
  <Art>
    <rect x="54" y="6" width="52" height="78" rx="10" />
    <path d="M66 20h28" strokeWidth="3" />
    <path d="M66 20h10" strokeWidth="7" />
    <rect x="66" y="34" width="28" height="13" rx="6.5" strokeWidth="3" />
    <rect x="64" y="59" width="32" height="13" rx="6.5" {...solid} />
  </Art>
)
