import 'vitest'
import type { AxeMatchers } from 'vitest-axe/matchers'

// vitest-axe 0.1 only ships types for older Vitest versions.
declare module 'vitest' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type, @typescript-eslint/no-unused-vars
  interface Matchers<T> extends AxeMatchers {}
}
