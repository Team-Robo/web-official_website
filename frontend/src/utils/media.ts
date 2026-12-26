import { useSyncExternalStore } from 'react'

// Whether a CSS media query matches, kept up to date as the window changes
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false, // in the built HTML, until the page's code has started
  )
}

// Visitors who asked for less motion or less data: videos wait for a click and animations show their last frame
const wantsStill = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)

// The same while drawing a page. In the built HTML the answer is yes, so no video starts loading before we know
const noChanges = () => () => {}
export const useWantsStill = () => useSyncExternalStore(noChanges, wantsStill, () => true)
