import Image from 'next/image'
import React from 'react'

import bridge from '@/assets/images/school-to-work-bridge.jpg'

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
      <ul className="container absolute inset-x-0 bottom-3 flex justify-between gap-2 text-sm font-bold text-ink sm:bottom-6 sm:text-lg">
        {['In class', 'GyanSetu, the bridge', 'In real life'].map((label) => (
          <li key={label} className="rounded-2xl bg-background px-2.5 py-1.5 sm:px-5 sm:py-2">
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
