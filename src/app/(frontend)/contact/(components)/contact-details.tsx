import { IconMail, IconMapPin, IconPhone } from '@tabler/icons-react'
import React from 'react'

import { institute } from '@/components/site/data'

import { ContactItem } from './contact-item'

export function ContactDetails() {
  return (
    <aside aria-labelledby="details-title" className="grid gap-3 sm:gap-4">
      <h2
        id="details-title"
        className="font-display text-2xl leading-tight font-bold tracking-tight text-ink"
      >
        Reach us directly
      </h2>
      <ContactItem
        icon={<IconPhone aria-hidden stroke={1.5} />}
        label="Phone"
        value={institute.phone}
        copiedMessage="Phone number copied"
      />
      <ContactItem
        icon={<IconMail aria-hidden stroke={1.5} />}
        label="Email"
        value={institute.email}
        copiedMessage="Email copied"
      />
      <ContactItem
        icon={<IconMapPin aria-hidden stroke={1.5} />}
        label="Address"
        value={institute.address}
      />
    </aside>
  )
}
