import type { Metadata } from 'next'

import React from 'react'

import { FollowUs } from '@/components/site/follow-us'
import { Reveal } from '@/components/site/reveal'

import { ContactDetails } from './(components)/contact-details'
import { ContactFaq } from './(components)/contact-faq'
import { ContactFormSection } from './(components)/contact-form-section'
import { ContactHero } from './(components)/contact-hero'

export const metadata: Metadata = {
  title: 'Contact | Gyan Setu',
  description: 'Send Gyan Setu a message, or call or visit us.',
}

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <Reveal className="container grid items-start gap-10 py-12 sm:py-24 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12">
        <ContactFormSection />
        <ContactDetails />
      </Reveal>
      <ContactFaq />
      <FollowUs />
    </main>
  )
}
