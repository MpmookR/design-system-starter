import { Code, Notes, Section } from '../PageParts'

export function BrandPage() {
  return (
    <>
      <Section title="Make the theme">
        <ol className="grid max-w-prose list-decimal gap-2 pl-5">
          <li>
            Copy <code>src/theme/plain.css</code>, rename it, and change the
            name in <code>[data-theme='…']</code>.
          </li>
          <li>
            Change the values. Keep colours as six-digit hex, so the tests can
            read them.
          </li>
          <li>
            Import the file in <code>src/index.css</code>.
          </li>
          <li>
            In <code>index.html</code>, set <code>data-theme</code> to the new
            name, and <code>data-corners</code> to <code>pill</code> or{' '}
            <code>smooth</code>.
          </li>
          <li>
            Run <code>npm test</code>. It fails if any colours are too close to
            read.
          </li>
        </ol>
      </Section>
      <Section title="Use the parts in another project">
        <p className="max-w-prose">Copy these files and folders:</p>
        <Code>{`src/components
src/lib/cn.ts
src/theme
src/index.css`}</Code>
        <Notes>
          <li>
            Install <code>tailwindcss</code>,{' '}
            <code>class-variance-authority</code>, <code>clsx</code>,{' '}
            <code>tailwind-merge</code> and <code>lucide-react</code>.
          </li>
          <li>
            Add the <code>@</code> import path from <code>vite.config.ts</code>.
          </li>
        </Notes>
      </Section>
    </>
  )
}
