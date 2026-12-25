import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import teamLineUp from '@/assets/illustrations/team-line-up.svg'
import { Reveal } from '@/components/site/reveal'
import { SectionTitle } from '@/components/site/section-title'
import { Button } from '@/components/ui/button'

export function Team() {
  return (
    <section aria-labelledby="team-title" className="overflow-clip bg-sky">
      <Reveal className="container grid items-center gap-10 pt-12 sm:pt-20 lg:grid-cols-2 lg:gap-16">
        <div className="lg:pb-20">
          <SectionTitle id="team-title">Learn from people who do the work</SectionTitle>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty">
            Doctors, engineers and subject experts who use these lessons in their own jobs.
          </p>
          <Button asChild size="lg" className="mt-6 h-12 w-full px-6 text-base font-bold sm:w-auto">
            <Link href="/team">Meet our team</Link>
          </Button>
        </div>
        <Image
          src={teamLineUp}
          alt=""
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="mx-auto h-auto w-full max-w-2xl self-end"
        />
      </Reveal>
    </section>
  )
}
