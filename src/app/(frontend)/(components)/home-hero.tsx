import Link from 'next/link'
import React from 'react'

import { studyHref } from '@/components/site/data'
import { Button } from '@/components/ui/button'

import { IntroVideo } from './intro-video'

export function HomeHero() {
  return (
    <section className="bg-sky">
      <div className="container grid items-center gap-8 pt-10 pb-6 sm:gap-10 sm:pt-16 sm:pb-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-5xl xl:text-6xl">
            Learn for Life. Prepare for Exams.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl">
            We connect school lessons with real life and future careers, and prepare students for
            their exams.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 px-6 text-base font-bold">
              <a href="#courses">See courses</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-primary px-6 text-base font-bold text-ink"
            >
              <Link href={studyHref}>Get study materials</Link>
            </Button>
          </div>
        </div>
        <IntroVideo />
      </div>
    </section>
  )
}
