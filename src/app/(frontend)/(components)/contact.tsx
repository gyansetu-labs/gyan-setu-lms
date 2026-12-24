import Link from 'next/link'
import React from 'react'

import { ContactItems } from '@/components/site/contact-items'
import { SectionTitle } from '@/components/site/section-title'
import { Button } from '@/components/ui/button'

export function Contact() {
  return (
    <section aria-labelledby="contact-title">
      <div className="container py-12 sm:py-24">
        <SectionTitle id="contact-title">Contact us</SectionTitle>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          Students, parents and schools can call or write to us.
        </p>
        <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3">
          <ContactItems />
        </div>
        <Button
          asChild
          size="lg"
          className="mt-8 h-12 w-full px-6 text-base font-bold sm:mt-10 sm:w-auto"
        >
          <Link href="/contact">Send us a message</Link>
        </Button>
      </div>
    </section>
  )
}
