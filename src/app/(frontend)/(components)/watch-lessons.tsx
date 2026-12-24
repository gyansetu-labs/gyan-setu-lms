import { IconBrandYoutube } from '@tabler/icons-react'
import Image from 'next/image'
import React from 'react'

import smartBoardLesson from '@/assets/illustrations/smart-board-lesson.svg'
import { youtube } from '@/components/site/data'
import { SectionTitle } from '@/components/site/section-title'
import { Button } from '@/components/ui/button'

export function WatchLessons() {
  return (
    <section aria-labelledby="watch-title" className="bg-ink text-primary-foreground">
      <div className="container grid items-center gap-10 pt-12 sm:pt-20 lg:grid-cols-2 lg:gap-16">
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
        <Image
          src={smartBoardLesson}
          alt="A teacher explaining a lesson on a smart board"
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="mx-auto h-auto w-full max-w-2xl self-end"
        />
      </div>
    </section>
  )
}
