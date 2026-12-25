'use client'

import { useEffect, useState } from 'react'

/** Near the top of the page the header always shows. About the height of the header. */
const topArea = 80

/** How far to scroll before anything changes, so a shaky finger does not make the header flicker. */
const minDistance = 8

/**
 * Tells when to hide the header to leave more room for the page: after scrolling down. It comes back
 * after scrolling up a little, and always shows near the top of the page.
 *
 * @returns `true` while the header should be hidden. It is `false` on the server and at first.
 *
 * @example
 * const hidden = useHideOnScroll()
 * return <header className={cn('sticky top-0', hidden && '-translate-y-full')} />
 */
export function useHideOnScroll() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let isHidden = false
    // The furthest point in the current direction. Distances are measured from here.
    let turn = window.scrollY

    const update = (next: boolean, y: number) => {
      isHidden = next
      turn = y
      setHidden(next)
    }

    const onScroll = () => {
      // iPhones scroll past both ends of the page and bounce back, which is not a real scroll.
      const end = document.documentElement.scrollHeight - window.innerHeight
      const y = Math.max(0, Math.min(window.scrollY, end))

      if (isHidden) {
        turn = Math.max(turn, y)
        if (y <= topArea || turn - y > minDistance) update(false, y)
      } else {
        turn = Math.min(turn, y)
        if (y > topArea && y - turn > minDistance) update(true, y)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return hidden
}
