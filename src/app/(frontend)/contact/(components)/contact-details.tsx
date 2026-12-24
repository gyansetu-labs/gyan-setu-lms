import React from 'react'

import { ContactItems } from '@/components/site/contact-items'

export function ContactDetails() {
  return (
    <aside aria-labelledby="details-title" className="grid gap-3 sm:gap-4">
      <h2
        id="details-title"
        className="font-display text-2xl leading-tight font-bold tracking-tight text-ink"
      >
        Reach us directly
      </h2>
      <ContactItems />
    </aside>
  )
}
