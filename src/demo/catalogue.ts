import type { ComponentType } from 'react'

import {
  AccessibilityArt,
  ActionRowArt,
  AddressArt,
  BrandArt,
  ButtonArt,
  CardArt,
  CardDetailsArt,
  CheckboxArt,
  ColourArt,
  CornersArt,
  GiftOrderArt,
  OverlayArt,
  PaymentArt,
  StepsArt,
  SummaryArt,
  TextFieldArt,
  TypeArt,
  WalletButtonsArt,
} from './illustrations'
import { AccessibilityPage } from './pages/AccessibilityPage'
import { ActionRowPage } from './pages/ActionRowPage'
import { AddressPage } from './pages/AddressPage'
import { BrandPage } from './pages/BrandPage'
import { ButtonPage } from './pages/ButtonPage'
import { CardDetailsPage } from './pages/CardDetailsPage'
import { CardPage } from './pages/CardPage'
import { CheckboxPage } from './pages/CheckboxPage'
import { ColourPage } from './pages/ColourPage'
import { CornersPage } from './pages/CornersPage'
import { GiftOrderPage } from './pages/GiftOrderPage'
import { OverlayPage } from './pages/OverlayPage'
import { PaymentPage } from './pages/PaymentPage'
import { StepsPage } from './pages/StepsPage'
import { SummaryPage } from './pages/SummaryPage'
import { TextFieldPage } from './pages/TextFieldPage'
import { TypePage } from './pages/TypePage'
import { WalletButtonsPage } from './pages/WalletButtonsPage'
import type { Theme } from './theme-values'

export interface Page {
  /** Its address, after #. */
  id: string
  name: string
  summary: string
  /** States, parts and other names someone might look for. */
  keywords: string[]
  Art: ComponentType
  Content: ComponentType<{ theme: Theme }>
}

export interface Group {
  id: string
  name: string
  summary: string
  /** The tile colours. Both come from a pair the theme tests check. */
  tile: string
  pages: Page[]
}

/** Everything in the sidebar and on the overview. Add new parts here. */
export const groups: Group[] = [
  {
    id: 'getting-started',
    name: 'Getting started',
    summary: 'Put your own brand on the parts, and keep them easy to use.',
    tile: 'bg-primary text-primary-foreground',
    pages: [
      {
        id: 'new-brand',
        name: 'Start a new brand',
        summary:
          'Colours, fonts and corners live in one theme file, so the same parts can carry a different brand.',
        keywords: ['Theme', 'Copy to another project', 'Install'],
        Art: BrandArt,
        Content: BrandPage,
      },
      {
        id: 'accessibility',
        name: 'Accessibility',
        summary: 'The target is WCAG 2.2 AA, in every theme.',
        keywords: [
          'Contrast',
          'Focus ring',
          'Keyboard',
          'Reduced motion',
          'Screen reader',
          'Text size',
        ],
        Art: AccessibilityArt,
        Content: AccessibilityPage,
      },
    ],
  },
  {
    id: 'foundations',
    name: 'Foundations',
    summary: 'The colours, type and corners that every part shares.',
    tile: 'bg-attention text-attention-foreground',
    pages: [
      {
        id: 'colour',
        name: 'Colour',
        summary:
          'Colours are named after their job, so a new brand changes the values and nothing else.',
        keywords: ['Color', 'Palette', 'Tokens', 'Contrast', 'Hex'],
        Art: ColourArt,
        Content: ColourPage,
      },
      {
        id: 'type',
        name: 'Type',
        summary: 'One font for headings and one for everything else.',
        keywords: ['Typography', 'Font', 'Heading', 'Text size'],
        Art: TypeArt,
        Content: TypePage,
      },
      {
        id: 'corners',
        name: 'Corners',
        summary:
          'Cards have a smooth corner. Fields and buttons are pills or smooth.',
        keywords: ['Radius', 'Rounded', 'Pill', 'Smooth', 'Squircle'],
        Art: CornersArt,
        Content: CornersPage,
      },
    ],
  },
  {
    id: 'components',
    name: 'Components',
    summary: 'The parts to build a screen from, with every state they have.',
    tile: 'bg-current-step text-current-step-foreground',
    pages: [
      {
        id: 'action-row',
        name: 'Action row',
        summary:
          'Keeps the main button in one place, with the way back beside or below it.',
        keywords: ['Next', 'Back', 'Cancel', 'Footer'],
        Art: ActionRowArt,
        Content: ActionRowPage,
      },
      {
        id: 'address',
        name: 'Address',
        summary: 'Asks for a UK address, for billing or delivery.',
        keywords: ['Billing address', 'Delivery address', 'Postcode'],
        Art: AddressArt,
        Content: AddressPage,
      },
      {
        id: 'button',
        name: 'Button',
        summary: 'Starts an action, and explains itself when it can’t.',
        keywords: [
          'Primary',
          'Secondary',
          'Ghost',
          'Not ready',
          'Loading',
          'Disabled',
        ],
        Art: ButtonArt,
        Content: ButtonPage,
      },
      {
        id: 'card',
        name: 'Card',
        summary:
          'Groups things that belong together, shows a product, or warns about something important.',
        keywords: [
          'Product card',
          'Price',
          'Add to basket',
          'Quantity',
          'Sold out',
          'Card grid',
          'Warning card',
          'Allergy',
          'Alert',
          'Panel',
          'Surface',
          'Box',
        ],
        Art: CardArt,
        Content: CardPage,
      },
      {
        id: 'card-details',
        name: 'Card details',
        summary: 'Asks for a payment card, and catches typing mistakes early.',
        keywords: [
          'Payment',
          'Card number',
          'Expiry date',
          'Security code',
          'CVC',
          'CVV',
          'Credit card',
        ],
        Art: CardDetailsArt,
        Content: CardDetailsPage,
      },
      {
        id: 'checkbox',
        name: 'Checkbox',
        summary: 'Asks one yes or no question.',
        keywords: ['Tick', 'Toggle', 'Same as delivery'],
        Art: CheckboxArt,
        Content: CheckboxPage,
      },
      {
        id: 'overlay',
        name: 'Page overlay',
        summary: 'Shows more detail over the page, so people keep their place.',
        keywords: ['Dialog', 'Modal', 'Popup', 'Details', 'Close'],
        Art: OverlayArt,
        Content: OverlayPage,
      },
      {
        id: 'steps',
        name: 'Steps',
        summary:
          'Shows how far someone has got, and lets them go back to a step.',
        keywords: [
          'Step bar',
          'Step list',
          'Step layout',
          'Progress',
          'Wizard',
          'Needs attention',
        ],
        Art: StepsArt,
        Content: StepsPage,
      },
      {
        id: 'summary',
        name: 'Summary',
        summary: 'Shows what someone will pay, and opens to show why.',
        keywords: [
          'Order summary',
          'Total',
          'Basket',
          'Expand',
          'Collapse',
          'Accordion',
        ],
        Art: SummaryArt,
        Content: SummaryPage,
      },
      {
        id: 'text-field',
        name: 'Text field',
        summary: 'Asks for one short answer, with a hint and a clear error.',
        keywords: [
          'Input',
          'Form',
          'Label',
          'Hint',
          'Error',
          'Prefix',
          'Suffix',
          'Disabled',
        ],
        Art: TextFieldArt,
        Content: TextFieldPage,
      },
      {
        id: 'wallet-buttons',
        name: 'Wallet buttons',
        summary: 'Quick payment with Apple Pay or Google Pay.',
        keywords: ['Apple Pay', 'Google Pay', 'Express checkout', 'Payment'],
        Art: WalletButtonsArt,
        Content: WalletButtonsPage,
      },
    ],
  },
  {
    id: 'patterns',
    name: 'Patterns',
    summary: 'The parts working together on a real task.',
    tile: 'bg-selected text-foreground',
    pages: [
      {
        id: 'gift-order',
        name: 'Gift card order',
        summary:
          'A short order in three steps, from the amount to a final check.',
        keywords: ['Form', 'Checkout', 'Phone', 'iPad', 'Desktop', 'Example'],
        Art: GiftOrderArt,
        Content: GiftOrderPage,
      },
      {
        id: 'payment',
        name: 'Payment',
        summary:
          'A summary of the order, then a quick way to pay or card details.',
        keywords: [
          'Checkout',
          'Declined',
          'Receipt',
          'Billing address',
          'Order summary',
          'Apple Pay',
        ],
        Art: PaymentArt,
        Content: PaymentPage,
      },
    ],
  },
]
