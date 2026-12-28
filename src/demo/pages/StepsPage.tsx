import { useState } from 'react'

import { Card, type Step, StepBar, StepList } from '@/components'

import { Code, Notes, Section } from '../PageParts'

const steps: Step[] = [
  { id: 'gift', label: 'Gift', status: 'done' },
  { id: 'recipient', label: 'Who it’s for', status: 'attention' },
  { id: 'message', label: 'Message', status: 'todo' },
  { id: 'check', label: 'Check your order', status: 'todo', isLocked: true },
]

export function StepsPage() {
  const [currentId, setCurrentId] = useState('message')
  const shared = { steps, currentId, onSelect: setCurrentId }

  return (
    <>
      <Section title="Step list">
        <Card className="max-w-sm p-4">
          <StepList {...shared} />
        </Card>
      </Section>
      <Section title="Step bar">
        <p className="max-w-prose">
          The same steps for a narrow space. Press the bar to open the list.
        </p>
        <div className="max-w-sm">
          <StepBar {...shared} />
        </div>
      </Section>
      <Section title="How they behave">
        <Notes>
          <li>
            A step is to do, done or needs attention. Each has its own shape as
            well as colour.
          </li>
          <li>
            A locked step can’t be opened yet, such as one after an unanswered
            step.
          </li>
          <li>
            Choosing a step from the bar closes the list and returns focus to
            the bar.
          </li>
          <li>
            <code>StepLayout</code> picks for you: the bar above the content,
            and from 56rem the list beside it. See the{' '}
            <a href="#gift-order" className="underline">
              gift card order
            </a>
            .
          </li>
        </Notes>
      </Section>
      <Section title="Code">
        <Code>{`<StepLayout
  label="Order progress"
  steps={steps}
  currentId={currentId}
  onSelect={setCurrentId}
>
  {content}
</StepLayout>`}</Code>
      </Section>
    </>
  )
}
