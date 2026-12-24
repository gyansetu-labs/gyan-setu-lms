import Image from 'next/image'
import React from 'react'

import teamExperts from '@/assets/illustrations/team-experts.svg'

export function TeamHero() {
  return (
    <section className="bg-sky">
      <div className="container grid items-center gap-8 pt-10 sm:gap-10 sm:pt-16 lg:grid-cols-2 lg:gap-16">
        <div className="lg:pb-16">
          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl xl:text-7xl">
            Our team
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl">
            Learn from doctors, engineers and subject experts who use these lessons in their own
            work.
          </p>
        </div>
        <Image
          src={teamExperts}
          alt="A doctor, an engineer and a teacher from the team"
          preload
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="h-auto w-full self-end"
        />
      </div>
    </section>
  )
}
