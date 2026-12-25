import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import contactAdvisor from '@/assets/illustrations/contact-advisor.svg'
import { Reveal } from '@/components/site/reveal'
import { SectionTitle } from '@/components/site/section-title'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function Guidance() {
  return (
    <section aria-labelledby="guidance-title" className="container py-12 sm:py-24">
      <Reveal>
        <Card className="grid items-center gap-8 bg-sky px-6 pt-8 pb-0 text-base shadow-none ring-0 sm:px-10 sm:pt-10 lg:grid-cols-2 lg:gap-16 lg:px-16">
          <div className="lg:pb-10">
            <SectionTitle id="guidance-title">Personal guidance</SectionTitle>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty">
              Ask our experts about subjects, study plans, entrance exams or careers.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-6 h-12 w-full px-6 text-base font-bold sm:w-auto"
            >
              <Link href="/contact">Send us a message</Link>
            </Button>
          </div>
          <Image
            src={contactAdvisor}
            alt=""
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="h-auto w-full self-end"
          />
        </Card>
      </Reveal>
    </section>
  )
}
