import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** The part of the address after #, so every page has a link and Back works. */
export function useRoute() {
  return useSyncExternalStore(subscribe, () => window.location.hash.slice(1))
}
