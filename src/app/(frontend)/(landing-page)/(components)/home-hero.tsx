import { ArrowRight, CalendarClock, CalendarDays } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import { studyHref } from '@/components/site/data'
import { Button } from '@/components/ui/button'
import { Link as TextLink } from '@/components/ui/link'
import { getLatestRoutine } from '@/server/modules/routines/action'
import { cn } from '@/shared/lib/ui'

import { HeroVideo } from './hero-video'

export async function HomeHero() {
  const latest = await getLatestRoutine()

  return (
    <section className="bg-sky">
      {latest && (
        <TextLink
          href={`/routines/${encodeURIComponent(latest.slug)}`}
          className="group block bg-gold-foreground text-white no-underline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
        >
          <span className="container flex min-h-12 items-center justify-between gap-3 py-2 text-sm sm:justify-center sm:gap-5 sm:text-base">
            <span className="flex min-w-0 items-center gap-2 sm:gap-4">
              <span className="flex shrink-0 items-center gap-2 text-gold">
                <CalendarClock aria-hidden className="size-5" />
                <span className="sr-only text-sm sm:not-sr-only">
                  Latest<span className="sr-only"> routine</span>
                </span>
              </span>
              <span
                className="line-clamp-2 min-w-0 font-bold wrap-anywhere sm:border-l sm:border-white/30 sm:pl-4"
                title={latest.title}
              >
                {latest.title}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5 font-bold text-gold underline-offset-4 group-hover:underline group-active:opacity-80 sm:text-sm">
              <span>
                View<span className="hidden sm:inline"> schedule</span>
              </span>
              <ArrowRight
                aria-hidden
                className="size-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-enter motion-safe:pointer-fine:group-hover:translate-x-0.5"
              />
            </span>
          </span>
        </TextLink>
      )}
      <div
        className={cn(
          'container grid items-center gap-8 pb-8 sm:gap-10 sm:pb-10 lg:grid-cols-2 lg:gap-16 lg:pb-4',
          latest ? 'pt-8 sm:pt-10 lg:pt-16' : 'pt-14 sm:pt-20 lg:pt-28',
        )}
      >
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
