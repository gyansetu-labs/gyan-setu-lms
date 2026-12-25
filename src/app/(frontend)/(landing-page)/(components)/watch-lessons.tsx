import { IconBrandYoutube } from '@tabler/icons-react'
import Image from 'next/image'
import React from 'react'

import smartBoardLesson from '@/assets/illustrations/smart-board-lesson.svg'
import { youtube } from '@/components/site/data'
import { Reveal } from '@/components/site/reveal'
import { SectionTitle } from '@/components/site/section-title'
import { Button } from '@/components/ui/button'

export function WatchLessons() {
  return (
    <section aria-labelledby="watch-title" className="overflow-clip bg-ink text-primary-foreground">
      <Reveal className="container grid items-center gap-10 pt-12 sm:pt-20 lg:grid-cols-2 lg:gap-16">
        <div className="lg:order-last lg:pb-20">
          <SectionTitle id="watch-title" className="text-primary-foreground">
            Watch our lectures on YouTube
          </SectionTitle>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-primary-foreground/85">
            Smart board lessons for every chapter, taught by our experts.
          </p>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="mt-6 h-12 w-full px-6 text-base font-bold text-ink sm:w-auto"
          >
            <a href={youtube} target="_blank" rel="noopener noreferrer">
              <IconBrandYoutube aria-hidden className="size-5" />
              Watch on YouTube
            </a>
          </Button>
        </div>
        {/* The button is the link for keyboards and screen readers, so they skip the picture. */}
        <a
          href={youtube}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden
          className="mx-auto block w-full max-w-2xl self-end"
        >
          <picture>
            {/* The page decides, because the picture can't see the visitor's motion setting. */}
            <source
              srcSet={`${smartBoardLesson.src}#animated`}
              media="(prefers-reduced-motion: no-preference)"
            />
            <Image src={smartBoardLesson} alt="" className="h-auto w-full" />
          </picture>
        </a>
      </Reveal>
    </section>
  )
}
