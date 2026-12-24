'use client'

import { IconPlayerPlayFilled } from '@tabler/icons-react'
import React, { useRef, useState } from 'react'

import introPoster from '@/assets/images/intro-poster.jpg'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Button } from '@/components/ui/button'

export function IntroVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-4xl shadow-xl">
      <video
        ref={video}
        src="/videos/intro.mp4"
        poster={introPoster.src}
        preload="none"
        playsInline
        controls={started}
        onPlay={() => setStarted(true)}
        aria-label="GyanSetu Labs intro"
        className="size-full object-cover"
      />
      {!started && (
        <Button
          variant="outline"
          size="lg"
          onClick={() => video.current?.play()}
          className="absolute bottom-4 left-1/2 h-12 -translate-x-1/2 px-6 text-base font-bold text-ink sm:bottom-6"
        >
          <IconPlayerPlayFilled aria-hidden className="size-5" />
          Watch our intro
        </Button>
      )}
    </AspectRatio>
  )
}
