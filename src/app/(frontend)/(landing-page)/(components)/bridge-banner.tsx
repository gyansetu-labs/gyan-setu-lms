import Image from 'next/image'
import React from 'react'

import bridge from '@/assets/images/school-to-work-bridge.jpg'
import { cn } from '@/shared/lib/ui'

const sign =
  'relative mt-3 rounded-sm border-b-3 border-ink/25 bg-gold px-1.5 py-1 whitespace-nowrap min-[24rem]:px-2 before:absolute sm:px-4 lg:mt-5 lg:px-5 lg:py-1.5'
const ropes =
  'origin-[50%_-1.25rem] animate-sway before:inset-x-3 before:bottom-full before:h-5 before:border-x-2 before:border-ink'
const post =
  'before:top-full before:left-1/2 before:h-40 before:w-2 before:-translate-x-1/2 before:bg-gold before:brightness-75 sm:before:w-3'

export function BridgeBanner() {
  return (
    <div className="relative bg-sky">
      {/* The top fades out, so the picture's sky runs into the hero above. */}
      <Image
        src={bridge}
        alt="Students cross a hill bridge from their school to a hospital, a hydropower dam and an engineer at work"
        preload
        sizes="(min-width: 48rem) 100vw, 200vw"
        className="h-64 w-full mask-t-from-85% object-cover sm:h-80 md:h-auto"
      />
      {/* Wooden signs that belong to the picture: the middle one hangs from the bridge, which ends
          78% down at every size, and the others stand on the hills. */}
      <ul className="container absolute inset-x-0 top-[78%] bottom-0 flex items-start justify-between gap-1 overflow-hidden text-xs font-bold text-gold-foreground min-[24rem]:text-sm sm:grid sm:grid-cols-[1fr_auto_1fr] sm:text-base lg:text-lg">
        <li className={cn(sign, post, 'justify-self-start')}>In class</li>
        <li className={cn(sign, ropes)}>GyanSetu, the bridge</li>
        <li className={cn(sign, post, 'justify-self-end')}>In real life</li>
      </ul>
    </div>
  )
}
