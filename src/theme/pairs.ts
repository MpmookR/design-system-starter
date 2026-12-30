/** Text on its background: WCAG 2.2 AA needs 4.5:1. */
export const textPairs = [
  ['foreground', 'background'],
  ['foreground', 'surface'],
  ['foreground', 'selected'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'surface'],
  ['primary', 'surface'],
  ['primary-foreground', 'primary'],
  ['primary-foreground', 'primary-hover'],
  ['current-foreground', 'current'],
  ['attention-foreground', 'attention'],
  ['foreground', 'warning'],
  ['danger', 'background'],
  ['danger', 'surface'],
  ['disabled-foreground', 'disabled'],
] as const

/** Edges and indicators: 3:1. */
export const interfacePairs = [
  ['border', 'background'],
  ['border', 'surface'],
  ['ring', 'background'],
  ['ring', 'surface'],
  ['primary', 'background'],
  ['warning-icon', 'warning'],
] as const
