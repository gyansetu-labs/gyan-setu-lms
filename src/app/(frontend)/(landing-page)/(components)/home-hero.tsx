import { CalendarDays } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import { studyHref } from '@/components/site/data'
import { Button } from '@/components/ui/button'

import { HeroVideo } from './hero-video'

export function HomeHero() {
  return (
    <section className="bg-sky">
      <div className="container grid items-center gap-8 pt-14 pb-8 sm:gap-10 sm:pt-20 sm:pb-10 lg:grid-cols-2 lg:gap-16 lg:pt-28 lg:pb-4">
        <div>
          <h1 className="animate-rise font-display text-4xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-5xl xl:text-6xl">
            Learn for Life. Prepare for Exams.
          </h1>
          <p className="mt-4 animate-rise delay-75 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl">
            We connect school lessons with real life and future careers, and prepare students for
            their exams.
          </p>
          <div className="mt-6 flex animate-rise flex-col gap-3 delay-150 sm:flex-row sm:flex-wrap">
            {/* <Button asChild size="lg" className="h-12 px-6 text-base font-bold">
              <a href="#courses">See courses</a>
            </Button> */}
            <Button asChild size="lg" className="h-12 px-6 text-base font-bold">
              <Link href={studyHref}>Get study materials</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 px-6 text-base font-bold text-primary"
            >
              <Link href="/routines">
                <CalendarDays aria-hidden className="size-5" />
                Exam routines
              </Link>
            </Button>
          </div>
        </div>
        <HeroVideo />
      </div>
    </section>
  )
}
