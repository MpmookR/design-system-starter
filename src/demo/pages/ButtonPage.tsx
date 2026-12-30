import { ArrowRightIcon, PlusIcon } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components'

import { Code, Notes, Section } from '../PageParts'

const LOADING_MS = 2000

export function ButtonPage() {
  return (
    <>
      <Section title="Kinds">
        <div className="flex flex-wrap gap-3">
          <Button>
            Primary
            <ArrowRightIcon aria-hidden />
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </Section>
      <Section title="States">
        <div className="flex flex-wrap gap-3">
          <Button isNotReady>Not ready yet</Button>
          <Button disabled>Disabled</Button>
          <LoadingExample />
        </div>
        <Notes>
          <li>
            <strong>Not ready</strong> looks inactive but can still be pressed,
            so the form can explain what’s missing. Move focus to the first
            problem.
          </li>
          <li>
            <strong>Loading</strong> ignores more presses, keeps focus and reads
            out its new label.
          </li>
          <li>
            <strong>Disabled</strong> can’t be pressed or focused. Use it only
            when the reason is already clear on screen.
          </li>
        </Notes>
      </Section>
      <Section title="Sizes">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Medium, 44px</Button>
          <Button size="lg">Large, 48px</Button>
          <Button size="icon" aria-label="Add">
            <PlusIcon aria-hidden />
          </Button>
        </div>
        <p className="max-w-prose">
          The icon size is 48px too. Give it an <code>aria-label</code> that
          says what it does and to what, such as “Add Small gift card”.
        </p>
      </Section>
      <Section title="Code">
        <Code>{`<Button>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button isNotReady={!isValid}>Next</Button>
<Button isLoading={isSaving} loadingLabel="Saving">Save</Button>`}</Code>
      </Section>
    </>
  )
}

function LoadingExample() {
  const [isLoading, setIsLoading] = useState(false)
  const load = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), LOADING_MS)
  }
  return (
    <Button isLoading={isLoading} loadingLabel="Saving" onClick={load}>
      Press to load
    </Button>
  )
}
