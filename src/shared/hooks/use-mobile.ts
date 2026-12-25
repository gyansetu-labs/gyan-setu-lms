'use client'

import { useSyncExternalStore } from 'react'

const mobileQuery = '(width < 48rem)'

/**
 * Listens for the screen crossing the mobile breakpoint.
 *
 * @param onChange - Called each time the screen becomes mobile or stops being mobile.
 * @returns A function that stops listening.
 */
function subscribe(onChange: () => void) {
  const media = window.matchMedia(mobileQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

/**
 * Tells whether the screen is narrower than Tailwind's `md` breakpoint (48rem).
 * The component re-renders when the screen crosses that width.
 *
 * @returns `true` on mobile screens. Always `false` on the server and during hydration,
 * so prefer Tailwind's `md:` classes when only the styling changes.
 *
 * @example
 * const isMobile = useIsMobile()
 * return isMobile ? <Drawer /> : <Dialog />
 */
export function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(mobileQuery).matches,
    () => false,
  )
}
