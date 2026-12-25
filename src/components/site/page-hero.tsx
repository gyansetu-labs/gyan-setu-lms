import Image, { type StaticImageData } from 'next/image'
import React from 'react'

type Props = {
  /** Smaller line above the title, read as part of the heading. */
  eyebrow?: string
  title: string
  description: string
  /** Drawn on a transparent background, so it stands on the bottom edge of the sky band. */
  illustration: StaticImageData
  alt: string
  /** Buttons below the description. */
  children?: React.ReactNode
}

export function PageHero({ eyebrow, title, description, illustration, alt, children }: Props) {
  return (
    <section className="bg-sky">
      <div className="container grid items-center gap-8 pt-10 sm:gap-10 sm:pt-16 lg:grid-cols-2 lg:gap-16">
        <div className="lg:pb-16">
          <h1 className="animate-rise font-display text-4xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl xl:text-7xl">
            {eyebrow && (
              <span className="mb-1 block text-2xl tracking-normal text-primary sm:mb-2 sm:text-3xl">
                {eyebrow}{' '}
              </span>
            )}
            {title}
          </h1>
          <p className="mt-4 animate-rise delay-75 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl">
            {description}
          </p>
          {children && <div className="animate-rise delay-150">{children}</div>}
        </div>
        <Image
          src={illustration}
          alt={alt}
          preload
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="h-auto w-full self-end"
        />
      </div>
    </section>
  )
}
