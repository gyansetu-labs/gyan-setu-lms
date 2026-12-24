import { IconArrowNarrowDownDashed } from '@tabler/icons-react'
import Image from 'next/image'
import React from 'react'

import contactAdvisor from '@/assets/illustrations/contact-advisor.svg'
import { Button } from '@/components/ui/button'

export function ContactHero() {
  return (
    <section className="bg-sky">
      <div className="container grid items-center gap-8 pt-10 sm:gap-10 sm:pt-16 lg:grid-cols-2 lg:gap-16">
        <div className="lg:pb-16">
          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl xl:text-7xl">
            Contact us
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl">
            Ask us about a course, a lesson or your exam. Students, parents and schools are all
            welcome.
          </p>
          <Button asChild size="lg" className="mt-6 h-12 px-6 text-base font-bold">
            <a href="#form-title">
              Send us a message
              <IconArrowNarrowDownDashed aria-hidden data-icon="inline-end" className="size-5" />
            </a>
          </Button>
        </div>
        <Image
          src={contactAdvisor}
          alt="A father and his daughter talking to an advisor"
          preload
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="h-auto w-full self-end"
        />
      </div>
    </section>
  )
}
