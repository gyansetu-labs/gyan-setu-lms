'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

import poster from '@/assets/images/hero-poster.jpg'
import { AspectRatio } from '@/components/ui/aspect-ratio'

/**
 * Plays by itself without sound. A click or keyboard focus shows the controls, to pause it or turn
 * the sound on.
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const [controls, setControls] = useState(false)
  const showControls = useCallback(() => setControls(true), [])

  // Not the autoPlay attribute: it would ignore the reduced motion setting, and React leaves
  // `muted` out of the server HTML, so browsers would block it.
  useEffect(() => {
    const element = video.current
    if (!element) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      showControls()
      return
    }
    element.muted = true
    element.play().catch(showControls) // Blocked, for example in battery saver.
  }, [showControls])

  return (
    <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-4xl shadow-xl">
      <video
        ref={video}
        src="/videos/hero.mp4"
        poster={poster.src}
        preload="none"
        muted
        loop
        playsInline
        controls={controls}
        tabIndex={0}
        onClick={showControls}
        onFocus={showControls}
        aria-label="GyanSetu Labs video"
        className="size-full cursor-pointer object-cover"
      />
    </AspectRatio>
  )
}
