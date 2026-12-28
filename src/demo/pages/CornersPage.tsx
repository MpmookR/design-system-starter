import { Button, Card, TextField } from '@/components'

import { Notes, Section } from '../PageParts'

export function CornersPage() {
  return (
    <>
      <Section title="Cards">
        <div className="grid grid-cols-1 gap-6 @lg:grid-cols-2">
          <Card className="grid min-h-40 place-items-center">Smooth</Card>
          <div className="grid min-h-40 place-items-center rounded-(--corner-card) border bg-surface p-6">
            Standard, to compare
          </div>
        </div>
        <Notes>
          <li>
            Cards have Figma’s 60% corner smoothing, through CSS{' '}
            <code>corner-shape</code>.
          </li>
          <li>
            Browsers without it show a normal rounded corner of the same size,
            so these two look the same there.
          </li>
        </Notes>
      </Section>
      <Section title="Fields and buttons">
        <div className="flex flex-wrap items-end gap-4">
          <TextField label="Name" autoComplete="off" />
          <Button>Save</Button>
        </div>
        <Notes>
          <li>
            Set <code>data-corners</code> once, on <code>&lt;html&gt;</code>, to{' '}
            <code>pill</code> or <code>smooth</code>.
          </li>
          <li>Open Display at the top of the page to see both.</li>
        </Notes>
      </Section>
    </>
  )
}
