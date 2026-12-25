'use client'

import React, { useCallback } from 'react'
import { useOnInView } from 'react-intersection-observer'

/**
 * A block that gently rises into place the first time it is scrolled into view. The styles are in
 * `globals.css`.
 *
 * The page arrives with everything visible. Only blocks still below the screen are hidden once the
 * script runs, so nothing flashes and nothing is lost without JavaScript.
 */
export function Reveal(props: React.ComponentProps<'div'>) {
  const observe = useOnInView<HTMLDivElement>(
    (inView, { target }) => {
      if (inView && target.dataset.reveal) target.dataset.reveal = 'shown'
    },
    // Blocks above the screen count as in view, for visitors who jump past them with the End key.
    { rootMargin: '100000px 0px -10% 0px', triggerOnce: true },
  )

  const ref = useCallback(
    (element: HTMLDivElement | null) => {
      if (element && element.getBoundingClientRect().top >= window.innerHeight) {
        element.dataset.reveal = 'hidden'
      }
      return observe(element)
    },
    [observe],
  )

  return <div ref={ref} {...props} />
}
