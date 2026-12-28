import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Teaches tailwind-merge the two corner utilities from index.css.
const twMerge = extendTailwindMerge({
  extend: { classGroups: { rounded: ['rounded-card', 'rounded-control'] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
