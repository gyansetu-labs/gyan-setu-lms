'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

import { track, trackPage } from '@/shared/lib-dom/analytics'

export function Analytics({ container }: { container: string }) {
  const pathname = usePathname()
  const previous = useRef<string>(undefined)

  useEffect(() => {
    const path = document.querySelector('[data-not-found]') ? '/404' : pathname
    const stop = trackPage(container, path, previous.current)
    if (!stop) return
    previous.current = path

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio < 0.25) continue
          observer.unobserve(entry.target)
          track(entry.target.id === 'courses-title' ? 'courses_impression' : 'materials_impression')
        }
      },
      { threshold: 0.25 },
    )
    if (path === '/') {
      document
        .querySelectorAll('#study-materials-title, #courses-title')
        .forEach((title) => observer.observe(title))
    }
    return () => {
      observer.disconnect()
      stop()
    }
  }, [container, pathname])

  return null
}
