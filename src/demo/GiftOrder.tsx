import { type FormEvent, type ReactNode, useRef, useState } from 'react'

import {
  ActionRow,
  Button,
  Card,
  type Step,
  StepLayout,
  TextField,
  useField,
} from '@/components'

import {
  giftLimits,
  validateAmount,
  validateEmail,
  validateName,
} from './gift-order'

const SAVE_MS = 900

/** A short order that uses every component together. */
export function GiftOrder() {
  const amount = useField(validateAmount)
  const name = useField(validateName)
  const email = useField(validateEmail)
  const [current, setCurrent] = useState(0)
  const [furthest, setFurthest] = useState(0)
  const [isSaving, setIsSaving] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  const stages: {
    id: string
    label: string
    title: string
    fields: { isValid: boolean; reveal: () => void }[]
    content: ReactNode
  }[] = [
    {
      id: 'gift',
      label: 'Gift',
      title: 'How much would you like to give?',
      fields: [amount],
      content: (
        <TextField
          label="Gift amount"
          hint={`From £${giftLimits.lowest} to £${giftLimits.highest}`}
          prefix="£"
          inputMode="numeric"
          autoComplete="off"
          {...amount.fieldProps}
        />
      ),
    },
    {
      id: 'recipient',
      label: 'Who it’s for',
      title: 'Who is it for?',
      fields: [name, email],
      content: (
        <>
          <TextField
            label="Their name"
            autoComplete="off"
            {...name.fieldProps}
          />
          <TextField
            label="Their email"
            hint="We’ll send the gift card here"
            type="email"
            autoComplete="off"
            {...email.fieldProps}
          />
        </>
      ),
    },
    {
      id: 'check',
      label: 'Check your order',
      title: 'Check your order',
      fields: [],
      content: (
        <Card>
          <p>
            A £{amount.value} gift card for {name.value}, sent to{' '}
            <span className="wrap-anywhere">{email.value}</span>.
          </p>
        </Card>
      ),
    },
  ]

  const stage = stages[current]
  const isLast = current === stages.length - 1
  const isStageValid = (index: number) =>
    stages[index].fields.every((field) => field.isValid)

  const steps: Step[] = stages.map(({ id, label }, index) => ({
    id,
    label,
    isLocked:
      index > furthest ||
      stages.slice(0, index).some((_, before) => !isStageValid(before)),
    status:
      index >= furthest
        ? 'todo'
        : isStageValid(index)
          ? 'done'
          : index === current
            ? 'todo'
            : 'attention',
  }))

  const open = (index: number) => {
    setCurrent(index)
    setFurthest((previous) => Math.max(previous, index))
    // After the new heading is on the page.
    requestAnimationFrame(() => heading.current?.focus())
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!isStageValid(current)) {
      stage.fields.forEach((field) => field.reveal())
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLInputElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      open(isLast ? 0 : current + 1)
    }, SAVE_MS)
  }

  return (
    <StepLayout
      label="Order progress"
      steps={steps}
      currentId={stage.id}
      onSelect={(id) => open(stages.findIndex((item) => item.id === id))}
    >
      <form ref={form} noValidate onSubmit={submit} className="grid gap-8">
        <h3
          ref={heading}
          tabIndex={-1}
          className="font-heading text-3xl leading-tight font-semibold text-balance"
        >
          {stage.title}
        </h3>
        <div className="grid gap-5">{stage.content}</div>
        <ActionRow
          secondary={
            current > 0 && (
              <Button
                variant="ghost"
                size="lg"
                onClick={() => open(current - 1)}
              >
                Back
              </Button>
            )
          }
        >
          <Button
            type="submit"
            size="lg"
            isNotReady={!isStageValid(current)}
            isLoading={isSaving}
            loadingLabel="Saving"
          >
            {isLast ? 'Start again' : 'Next'}
          </Button>
        </ActionRow>
      </form>
    </StepLayout>
  )
}
