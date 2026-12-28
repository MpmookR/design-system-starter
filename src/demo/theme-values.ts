export const themes = [
  { value: 'signature', label: 'Signature' },
  { value: 'plain', label: 'Plain' },
] as const

export type Theme = (typeof themes)[number]['value']

// The files as written, because a build shortens the colours in them.
const files = import.meta.glob<string>('../theme/*.css', {
  query: '?raw',
  import: 'default',
  eager: true,
})

/** The value a theme file gives a name, such as primary. */
export function themeValue(theme: Theme, name: string) {
  const css = files[`../theme/${theme}.css`]
  return css?.match(new RegExp(`--${name}: ([^;]+);`))?.[1] ?? ''
}
